from flask import Flask, request, jsonify
from flask_cors import CORS
import math
import numpy as np
import logging
from decimal import Decimal, InvalidOperation

app = Flask(__name__)
CORS(app)

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

def validate_number(value):
    """Validate that the value is a valid number"""
    try:
        return float(value)
    except (TypeError, ValueError) as e:
        raise ValueError(f"Invalid number format: {e}")

def format_result(result):
    """Format result for JSON response"""
    if math.isnan(result):
        return "NaN"
    elif math.isinf(result):
        return "Infinity" if result > 0 else "-Infinity"
    elif result == int(result):
        return int(result)
    return round(result, 10)  # Limit precision to avoid floating point issues

@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({
        'status': 'healthy',
        'service': 'scientific-operations',
        'version': '1.0.0'
    })

@app.route('/sin', methods=['POST'])
def sine():
    try:
        data = request.get_json()
        if not data or 'value' not in data:
            return jsonify({'error': 'Missing required parameter: value'}), 400
        
        value = validate_number(data['value'])
        angle_mode = data.get('mode', 'radians')  # radians or degrees
        
        if angle_mode == 'degrees':
            value = math.radians(value)
        
        result = math.sin(value)
        
        logger.info(f"Sine: sin({data['value']} {angle_mode}) = {result}")
        return jsonify({
            'operation': 'sine',
            'operand': data['value'],
            'mode': angle_mode,
            'result': format_result(result)
        })
    
    except ValueError as e:
        return jsonify({'error': str(e)}), 400
    except Exception as e:
        logger.error(f"Sine error: {e}")
        return jsonify({'error': 'Internal server error'}), 500

@app.route('/cos', methods=['POST'])
def cosine():
    try:
        data = request.get_json()
        if not data or 'value' not in data:
            return jsonify({'error': 'Missing required parameter: value'}), 400
        
        value = validate_number(data['value'])
        angle_mode = data.get('mode', 'radians')
        
        if angle_mode == 'degrees':
            value = math.radians(value)
        
        result = math.cos(value)
        
        logger.info(f"Cosine: cos({data['value']} {angle_mode}) = {result}")
        return jsonify({
            'operation': 'cosine',
            'operand': data['value'],
            'mode': angle_mode,
            'result': format_result(result)
        })
    
    except ValueError as e:
        return jsonify({'error': str(e)}), 400
    except Exception as e:
        logger.error(f"Cosine error: {e}")
        return jsonify({'error': 'Internal server error'}), 500

@app.route('/tan', methods=['POST'])
def tangent():
    try:
        data = request.get_json()
        if not data or 'value' not in data:
            return jsonify({'error': 'Missing required parameter: value'}), 400
        
        value = validate_number(data['value'])
        angle_mode = data.get('mode', 'radians')
        
        if angle_mode == 'degrees':
            value = math.radians(value)
        
        result = math.tan(value)
        
        logger.info(f"Tangent: tan({data['value']} {angle_mode}) = {result}")
        return jsonify({
            'operation': 'tangent',
            'operand': data['value'],
            'mode': angle_mode,
            'result': format_result(result)
        })
    
    except ValueError as e:
        return jsonify({'error': str(e)}), 400
    except Exception as e:
        logger.error(f"Tangent error: {e}")
        return jsonify({'error': 'Internal server error'}), 500

@app.route('/log', methods=['POST'])
def logarithm():
    try:
        data = request.get_json()
        if not data or 'value' not in data:
            return jsonify({'error': 'Missing required parameter: value'}), 400
        
        value = validate_number(data['value'])
        base = data.get('base', 10)
        
        if value <= 0:
            return jsonify({'error': 'Logarithm undefined for non-positive numbers'}), 400
        
        if base <= 0 or base == 1:
            return jsonify({'error': 'Invalid logarithm base'}), 400
        
        result = math.log(value, base)
        
        logger.info(f"Logarithm: log_{base}({value}) = {result}")
        return jsonify({
            'operation': 'logarithm',
            'operand': value,
            'base': base,
            'result': format_result(result)
        })
    
    except ValueError as e:
        return jsonify({'error': str(e)}), 400
    except Exception as e:
        logger.error(f"Logarithm error: {e}")
        return jsonify({'error': 'Internal server error'}), 500

@app.route('/ln', methods=['POST'])
def natural_log():
    try:
        data = request.get_json()
        if not data or 'value' not in data:
            return jsonify({'error': 'Missing required parameter: value'}), 400
        
        value = validate_number(data['value'])
        
        if value <= 0:
            return jsonify({'error': 'Natural logarithm undefined for non-positive numbers'}), 400
        
        result = math.log(value)
        
        logger.info(f"Natural log: ln({value}) = {result}")
        return jsonify({
            'operation': 'natural_logarithm',
            'operand': value,
            'result': format_result(result)
        })
    
    except ValueError as e:
        return jsonify({'error': str(e)}), 400
    except Exception as e:
        logger.error(f"Natural log error: {e}")
        return jsonify({'error': 'Internal server error'}), 500

@app.route('/sqrt', methods=['POST'])
def square_root():
    try:
        data = request.get_json()
        if not data or 'value' not in data:
            return jsonify({'error': 'Missing required parameter: value'}), 400
        
        value = validate_number(data['value'])
        
        if value < 0:
            return jsonify({'error': 'Square root undefined for negative numbers'}), 400
        
        result = math.sqrt(value)
        
        logger.info(f"Square root: sqrt({value}) = {result}")
        return jsonify({
            'operation': 'square_root',
            'operand': value,
            'result': format_result(result)
        })
    
    except ValueError as e:
        return jsonify({'error': str(e)}), 400
    except Exception as e:
        logger.error(f"Square root error: {e}")
        return jsonify({'error': 'Internal server error'}), 500

@app.route('/power', methods=['POST'])
def power():
    try:
        data = request.get_json()
        if not data or 'base' not in data or 'exponent' not in data:
            return jsonify({'error': 'Missing required parameters: base, exponent'}), 400
        
        base = validate_number(data['base'])
        exponent = validate_number(data['exponent'])
        
        result = math.pow(base, exponent)
        
        logger.info(f"Power: {base}^{exponent} = {result}")
        return jsonify({
            'operation': 'power',
            'base': base,
            'exponent': exponent,
            'result': format_result(result)
        })
    
    except ValueError as e:
        return jsonify({'error': str(e)}), 400
    except OverflowError:
        return jsonify({'error': 'Result too large to compute'}), 400
    except Exception as e:
        logger.error(f"Power error: {e}")
        return jsonify({'error': 'Internal server error'}), 500

@app.route('/factorial', methods=['POST'])
def factorial():
    try:
        data = request.get_json()
        if not data or 'value' not in data:
            return jsonify({'error': 'Missing required parameter: value'}), 400
        
        value = validate_number(data['value'])
        
        if value < 0:
            return jsonify({'error': 'Factorial undefined for negative numbers'}), 400
        
        if value != int(value):
            return jsonify({'error': 'Factorial only defined for integers'}), 400
        
        value = int(value)
        
        if value > 170:  # Prevent overflow
            return jsonify({'error': 'Number too large for factorial calculation'}), 400
        
        result = math.factorial(value)
        
        logger.info(f"Factorial: {value}! = {result}")
        return jsonify({
            'operation': 'factorial',
            'operand': value,
            'result': result
        })
    
    except ValueError as e:
        return jsonify({'error': str(e)}), 400
    except Exception as e:
        logger.error(f"Factorial error: {e}")
        return jsonify({'error': 'Internal server error'}), 500

@app.route('/exp', methods=['POST'])
def exponential():
    try:
        data = request.get_json()
        if not data or 'value' not in data:
            return jsonify({'error': 'Missing required parameter: value'}), 400
        
        value = validate_number(data['value'])
        result = math.exp(value)
        
        logger.info(f"Exponential: e^{value} = {result}")
        return jsonify({
            'operation': 'exponential',
            'operand': value,
            'result': format_result(result)
        })
    
    except ValueError as e:
        return jsonify({'error': str(e)}), 400
    except OverflowError:
        return jsonify({'error': 'Result too large to compute'}), 400
    except Exception as e:
        logger.error(f"Exponential error: {e}")
        return jsonify({'error': 'Internal server error'}), 500

@app.route('/', methods=['GET'])
def info():
    return jsonify({
        'service': 'Scientific Operations Calculator',
        'version': '1.0.0',
        'endpoints': {
            'sin': 'POST /sin - {"value": number, "mode": "radians|degrees"}',
            'cos': 'POST /cos - {"value": number, "mode": "radians|degrees"}',
            'tan': 'POST /tan - {"value": number, "mode": "radians|degrees"}',
            'log': 'POST /log - {"value": number, "base": number}',
            'ln': 'POST /ln - {"value": number}',
            'sqrt': 'POST /sqrt - {"value": number}',
            'power': 'POST /power - {"base": number, "exponent": number}',
            'factorial': 'POST /factorial - {"value": integer}',
            'exp': 'POST /exp - {"value": number}'
        }
    })

@app.errorhandler(404)
def not_found(error):
    return jsonify({'error': 'Endpoint not found'}), 404

@app.errorhandler(405)
def method_not_allowed(error):
    return jsonify({'error': 'Method not allowed'}), 405

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5001, debug=True)