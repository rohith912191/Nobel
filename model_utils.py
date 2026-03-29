import joblib
import pandas as pd
import numpy as np
import math
from scipy.sparse import hstack

# Load all models and preprocessors
rf_model = joblib.load('models/age_regression_model.joblib')
scaler = joblib.load('models/age_scaler.joblib')
le_dict = joblib.load('models/age_label_encoders.joblib')

gender_model = joblib.load('models/gender_classification_model.joblib')
gender_preprocessor = joblib.load('models/gender_preprocessor.joblib')

# Load data for additional analysis
data = pd.read_csv('data/nobel_laureates_data.csv')
data['born'] = pd.to_datetime(data['born'], format='%d-%m-%Y', errors='coerce')
data = data.dropna(subset=['born'])
data['birth_year'] = data['born'].dt.year
data['age_at_award'] = data['year'] - data['birth_year']

def safe_transform(le, value):
    """Safely transform a value using LabelEncoder."""
    if value in le.classes_:
        return le.transform([value])[0]
    else:
        return -1

def predict_age(user_input):
    """Predict Nobel Prize age using regression model."""
    input_df = pd.DataFrame([user_input])
    
    # Encode categorical variables
    for col in le_dict:
        if col in input_df:
            input_df[col] = input_df[col].apply(lambda x: safe_transform(le_dict[col], x))
    
    # Scale features
    input_scaled = scaler.transform(input_df)
    
    # Predict
    pred_age = rf_model.predict(input_scaled)[0]
    if (2025-input_df['birth_year'].iloc[0])+5>=pred_age:
        return [math.ceil(pred_age),2025-input_df['birth_year'].iloc[0]+15]
    else:
        return [(2025-input_df['birth_year'].iloc[0])+15]

def get_top_organizations(gender, category,birth):
    """Get top 10 organizations for given gender and category."""
    # Create what-if scenarios for all organizations
    org_combos = data[['organizationName', 'organizationCountry']].drop_duplicates()
    
    what_if_list = []
    for _, row in org_combos.iterrows():
        what_if_list.append({
            'gender': gender,
            'bornCountry': 'Unknown',
            'organizationName': row['organizationName'],
            'organizationCountry': row['organizationCountry'],
            'category': category,
            'birth_year': birth,
            'award_year': 2025
        })
    
    what_if_df = pd.DataFrame(what_if_list)
    
    # Encode features
    for col in le_dict:
        if col in what_if_df:
            what_if_df[col] = what_if_df[col].apply(lambda x: safe_transform(le_dict[col], x))
    
    # Scale and predict
    what_if_scaled = scaler.transform(what_if_df)
    what_if_df['predicted_age'] = rf_model.predict(what_if_scaled)
    
    # Get top 10
    top_10 = what_if_df.sort_values('predicted_age').head(10)
    
    # Decode organization names
    top_10['organizationName'] = le_dict['organizationName'].inverse_transform(top_10['organizationName'].astype(int))
    top_10['organizationCountry'] = le_dict['organizationCountry'].inverse_transform(top_10['organizationCountry'].astype(int))
    
    return top_10[['organizationName', 'organizationCountry', 'predicted_age']].to_dict('records')

def load_classification_models():
    """Load the classification model and preprocessor with error handling."""
    try:
        print("Loading gender classification models...")
        gender_model = joblib.load('models/gender_classification_model.joblib')
        gender_preprocessor = joblib.load('models/gender_preprocessor.joblib')
        print("Models loaded successfully!")
        return gender_model, gender_preprocessor
    except FileNotFoundError as e:
        print(f"Model files not found: {e}")
        return None, None
    except Exception as e:
        print(f"Error loading classification models: {e}")
        return None, None

def predict_gender(user_input):
    """Predict gender using classification model with detailed error handling."""
    print(f"Predicting gender for input: {user_input}")
    
    try:
        gender_model, gender_preprocessor = load_classification_models()
        
        if gender_model is None or gender_preprocessor is None:
            print("Models could not be loaded!")
            return "Unknown", {"male": 0.5, "female": 0.5}
        
        # Create DataFrame from user input
        user_df = pd.DataFrame([user_input])
        user_df.drop('age', axis=1, inplace=True)
        print(f"Created DataFrame: {user_df}")
        
        # Transform the input
        user_transformed = gender_preprocessor.transform(user_df)
        print(f"Transformed input shape: {user_transformed.shape}")
        
        # Make prediction
        proba = gender_model.predict_proba(user_transformed)[0]
        classes = gender_model.classes_
        
        print(f"Classes: {classes}")
        print(f"Probabilities: {proba}")
        
        prob_dict = dict(zip(classes, proba))
        pred_gender = max(prob_dict, key=prob_dict.get)
        
        print(f"Predicted gender: {pred_gender}")
        print(f"Probability dict: {prob_dict}")
        
        return pred_gender, prob_dict
        
    except Exception as e:
        print(f"Error in predict_gender: {e}")
        print(f"Error type: {type(e)}")
        import traceback
        traceback.print_exc()
        return "Unknown", {"male": 0.5, "female": 0.5}

def get_gender_representations_by_category(category):
    """Get top organizations with best gender representation for the specified category."""
    try:
        print(f"Loading data for gender representations in category: {category}")
        data = pd.read_csv('data/nobel_laureates_data.csv')
        data = data.dropna(subset=['gender', 'bornCountry', 'organizationName', 'category'])
        
        # Filter by category
        category_data = data[data['category'].str.lower() == category.lower()]
        
        print(f"Data loaded, shape: {data.shape}")
        print(f"Category '{category}' data count: {len(category_data)}")
        print(f"Gender distribution in {category}: {category_data['gender'].value_counts()}")
        
        male_data = category_data[category_data['gender'] == 'male']
        female_data = category_data[category_data['gender'] == 'female']
        
        print(f"Male data count in {category}: {len(male_data)}")
        print(f"Female data count in {category}: {len(female_data)}")
        
        # Get top organizations for male laureates in this category
        male_top = (male_data
                   .groupby(['organizationName', 'organizationCountry'])
                   .size()
                   .reset_index(name='Count')
                   .sort_values(by='Count', ascending=False)
                   .head(10))
        
        # Get top organizations for female laureates in this category
        female_top = (female_data
                     .groupby(['organizationName', 'organizationCountry'])
                     .size()
                     .reset_index(name='Count')
                     .sort_values(by='Count', ascending=False)
                     .head(10))
        
        print(f"Male top organizations shape: {male_top.shape}")
        print(f"Female top organizations shape: {female_top.shape}")
        
        return male_top.to_dict('records'), female_top.to_dict('records')
        
    except Exception as e:
        print(f"Error in get_gender_representations_by_category: {e}")
        import traceback
        traceback.print_exc()
        return [], []
def load_field_classification_models():
    """Load the field classification model and preprocessors."""
    try:
        model = joblib.load('models/field_classification_model.joblib')
        preprocessor = joblib.load('models/field_preprocessor.joblib')
        tfidf = joblib.load('models/field_tfidf_vectorizer.joblib')
        return model, preprocessor, tfidf
    except Exception as e:
        print(f"Error loading field classification models: {e}")
        return None, None, None

def predict_field(user_input):
   
    try:
        model, preprocessor, tfidf = load_field_classification_models()
        
        if model is None or preprocessor is None or tfidf is None:
            return "Unknown", {}
        
        # Create DataFrame from user input
        user_df = pd.DataFrame([user_input])
        
        # Handle missing values
        if 'motivation' not in user_df.columns or pd.isna(user_df['motivation'].iloc[0]):
            user_df['motivation'] = ''
        
        # Transform structured features
        user_structured = preprocessor.transform(user_df)
        
        # Transform text features
        user_text = tfidf.transform(user_df['motivation'].fillna(''))
        
        # Combine features
        user_final = hstack([user_structured, user_text])
        
        # Make prediction
        prediction = model.predict(user_final)[0]
        probabilities = model.predict_proba(user_final)[0]
        classes = model.classes_
        
        prob_dict = dict(zip(classes, probabilities))
        
        return prediction, prob_dict
        
    except Exception as e:
        print(f"Error in predict_field: {e}")
        import traceback
        traceback.print_exc()
        return "Unknown", {}

def get_field_recommendations(predicted_field, user_country, user_age):
    """Generate personalized recommendations based on predicted field."""
    try:
        data = pd.read_csv('data/nobel_laureates_data.csv')
        
        # Filter by predicted field
        field_data = data[data['category'] == predicted_field]
        
        # Top institutions in this field
        top_institutions = field_data['organizationName'].value_counts().head(5).index.tolist()
        
        # Top countries in this field
        top_countries = field_data['organizationCountry'].value_counts().head(5).index.tolist()
        
        # Average age in this field
        field_data['born'] = pd.to_datetime(field_data['born'], errors='coerce')
        field_data = field_data.dropna(subset=['born'])
        field_data['age_at_award'] = field_data['year'] - field_data['born'].dt.year
        avg_age = field_data['age_at_award'].mean()
        
        recommendations = {
            'field': predicted_field,
            'top_institutions': top_institutions,
            'top_countries': top_countries,
            'average_age': round(avg_age, 1),
            'user_age_comparison': 'above' if user_age > avg_age else 'below',
            'field_laureate_count': len(field_data)
        }
        
        return recommendations
        
    except Exception as e:
        print(f"Error in get_field_recommendations: {e}")
        return None