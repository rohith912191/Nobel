import math
from flask import Flask, render_template, request
from model_utils import (
    get_gender_representations_by_category, predict_age, get_top_organizations, predict_gender, predict_field, get_field_recommendations
)

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/age_insights', methods=['GET', 'POST'])
def age_insights():
    result = None
    top_orgs = None
    user_data = None
    
    if request.method == 'POST':
        user_input = {
            'gender': request.form['gender'],
            'bornCountry': request.form['bornCountry'],
            'organizationName': request.form['organizationName'],
            'organizationCountry': request.form['organizationCountry'],
            'category': request.form['category'],
            'birth_year': int(request.form['birth_year']),
            'award_year': 2025
        }
    
        user_data = user_input.copy()
        
        predicted_age = predict_age(user_input)
        current_year = 2025
        current_age = current_year - user_input['birth_year']
        flag=True

        if abs(predicted_age[0]-current_age)<5:
            # Find future age that makes sense
            result = {
                'message': f"Based on your birth year ({user_input['birth_year']}), you are currently {current_age} years old. The initial prediction of {predicted_age[0]} years is too close to your current age. A more realistic prediction would be {predicted_age[1]}"
                ,'current_age':current_age
            }
            flag=False
        else:
            result = {
                'message': f"Predicted Nobel Prize age: {predicted_age[0]} years",'current_age':current_age
            }
        if not flag:
            top_orgs=None
        else:
            top_orgs = get_top_organizations(user_input['gender'], user_input['category'],user_input['birth_year'])
            predicted_age_val = math.floor(max(predicted_age[0], min(org['predicted_age'] for org in top_orgs)))
            result = {'message': f"Predicted Nobel Prize age: {predicted_age_val}",'current_age':current_age}

    
    return render_template('age_insights.html', result=result, top_orgs=top_orgs, user_data=user_data)


@app.route('/gender_insights', methods=['GET', 'POST'])
def gender_insights():
    result = None
    gender_probs = None
    male_reps = None
    female_reps = None
    user_data = None
    
    if request.method == 'POST':
        print("POST request received")
        
        try:
            user_input = {
                'category': request.form['category'],
                'year': 2025,
                'organizationCountry': request.form['organizationCountry'],
                'organizationName': request.form['organizationName'],
                'bornCountry': request.form['bornCountry'],
                'bornCity': request.form['bornCity'],
                'age':request.form['age']
            }
            
            print(f"User input: {user_input}")
            
            # Store user data for display
            user_data = user_input.copy()
            
            # Handle "Others" values for classification
            if user_input['organizationCountry'] == 'Others':
                user_input['organizationCountry'] = 'USA'
            
            if user_input['organizationName'] == 'Others':
                user_input['organizationName'] = 'Harvard University'
            
            if user_input['bornCountry'] == 'Others':
                user_input['bornCountry'] = 'USA'
            
            if user_input['bornCity'] == 'Others':
                user_input['bornCity'] = 'New York'
            
            print(f"Modified user input: {user_input}")
            
            # Make prediction
            pred_gender, prob_dict = predict_gender(user_input)
            result = f"Predicted gender: {pred_gender}"
            gender_probs = prob_dict
            
            # Get category-specific representations
            male_reps, female_reps = get_gender_representations_by_category(user_input['category'])
            
            print(f"Final result: {result}")
            print(f"Final probabilities: {gender_probs}")
            
        except Exception as e:
            print(f"Error in POST processing: {e}")
            import traceback
            traceback.print_exc()
            result = f"Error in prediction: {str(e)}"
            gender_probs = {}
            male_reps, female_reps = [], []
    
    return render_template('gender_insights.html', 
                         result=result, 
                         gender_probs=gender_probs,
                         male_reps=male_reps,
                         female_reps=female_reps,
                         user_data=user_data)
@app.route('/field_insights', methods=['GET', 'POST'])
def field_insights():
    """Field/Category prediction and insights page."""
    prediction = None
    probabilities = None
    recommendations = None
    user_data = None
    
    if request.method == 'POST':
        try:
            # Get form data
            user_input = {
                'gender': request.form['gender'],
                'year': 2025,
                'age': int(request.form['age']),
                'organizationCountry': request.form['organizationCountry'],
                'organizationName': request.form['organizationName'],
                'bornCountry': request.form['bornCountry'],
                'bornCity': request.form['bornCity'],
                'motivation': request.form['motivation']
            }
            
            # Store user data for display
            user_data = user_input.copy()
            
            # Handle "Others" values
            if user_input['organizationCountry'] == 'Others':
                user_input['organizationCountry'] = 'USA'
            
            if user_input['organizationName'] == 'Others':
                user_input['organizationName'] = 'Harvard University'
            
            if user_input['bornCountry'] == 'Others':
                user_input['bornCountry'] = 'USA'
            
            if user_input['bornCity'] == 'Others':
                user_input['bornCity'] = 'New York'
            
            # Make prediction
            predicted_field, prob_dict = predict_field(user_input)
            prediction = predicted_field
            probabilities = prob_dict
            
            # Get personalized recommendations
            recommendations = get_field_recommendations(
                predicted_field, 
                user_input['organizationCountry'],
                user_input['age']
            )
            
        except Exception as e:
            print(f"Error in field_insights POST: {e}")
            import traceback
            traceback.print_exc()
            prediction = "Error"
            probabilities = {}
    
    return render_template('field_insights.html',
                         prediction=prediction,
                         probabilities=probabilities,
                         recommendations=recommendations,
                         user_data=user_data)

if __name__ == '__main__':
    app.run(debug=True)