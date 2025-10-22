from flask import Flask, request, jsonify
from flask_cors import CORS
import logging
from decimal import Decimal, InvalidOperation, DivisionByZero

app = Flask(__name__)
CORS(app)

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

def validate_numbers(*args):
    """Validate that all arguments are valid numbers"""
    try:
        return [Decimal(str(arg)) for arg in args]
    except (InvalidOperation, TypeError, ValueError) as e:
        raise ValueError(f"Invalid number format: {e}")

def format_result(result):
    """Format decimal result for JSON response"""
    if result % 1 == 0:
        return int(result)
    return float(result)

@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({
        'status': 'healthy',
        'service': 'basic-operations',
        'version': '1.0.0'
    })

@app.route('/add', methods=['POST'])
def add():
    try:
        data = request.get_json()
        if not data or 'a' not in data or 'b' not in data:
            return jsonify({'error': 'Missing required parameters: a, b'}), 400
        
        a, b = validate_numbers(data['a'], data['b'])
        result = a + b
        
        logger.info(f"Addition: {a} + {b} = {result}")
        return jsonify({
            'operation': 'addition',
            'operands': [float(a), float(b)],
            'result': format_result(result)
        })
    
    except ValueError as e:
        return jsonify({'error': str(e)}), 400
    except Exception as e:
        logger.error(f"Addition error: {e}")
        return jsonify({'error': 'Internal server error'}), 500

@app.route('/subtract', methods=['POST'])
def subtract():
    try:
        data = request.get_json()
        if not data or 'a' not in data or 'b' not in data:
            return jsonify({'error': 'Missing required parameters: a, b'}), 400
        
        a, b = validate_numbers(data['a'], data['b'])
        result = a - b
        
        logger.info(f"Subtraction: {a} - {b} = {result}")
        return jsonify({
            'operation': 'subtraction',
            'operands': [float(a), float(b)],
            'result': format_result(result)
        })
    
    except ValueError as e:
        return jsonify({'error': str(e)}), 400
    except Exception as e:
        logger.error(f"Subtraction error: {e}")
        return jsonify({'error': 'Internal server error'}), 500

@app.route('/multiply', methods=['POST'])
def multiply():
    try:
        data = request.get_json()
        if not data or 'a' not in data or 'b' not in data:
            return jsonify({'error': 'Missing required parameters: a, b'}), 400
        
        a, b = validate_numbers(data['a'], data['b'])
        result = a * b
        
        logger.info(f"Multiplication: {a} * {b} = {result}")
        return jsonify({
            'operation': 'multiplication',
            'operands': [float(a), float(b)],
            'result': format_result(result)
        })
    
    except ValueError as e:
        return jsonify({'error': str(e)}), 400
    except Exception as e:
        logger.error(f"Multiplication error: {e}")
        return jsonify({'error': 'Internal server error'}), 500

@app.route('/divide', methods=['POST'])
def divide():
    try:
        data = request.get_json()
        if not data or 'a' not in data or 'b' not in data:
            return jsonify({'error': 'Missing required parameters: a, b'}), 400
        
        a, b = validate_numbers(data['a'], data['b'])
        
        if b == 0:
            return jsonify({'error': 'Division by zero is not allowed'}), 400
        
        result = a / b
        
        logger.info(f"Division: {a} / {b} = {result}")
        return jsonify({
            'operation': 'division',
            'operands': [float(a), float(b)],
            'result': format_result(result)
        })
    
    except ValueError as e:
        return jsonify({'error': str(e)}), 400
    except Exception as e:
        logger.error(f"Division error: {e}")
        return jsonify({'error': 'Internal server error'}), 500

@app.route('/percentage', methods=['POST'])
def percentage():
    try:
        data = request.get_json()
        if not data or 'value' not in data or 'percentage' not in data:
            return jsonify({'error': 'Missing required parameters: value, percentage'}), 400
        
        value, percent = validate_numbers(data['value'], data['percentage'])
        result = (value * percent) / 100
        
        logger.info(f"Percentage: {percent}% of {value} = {result}")
        return jsonify({
            'operation': 'percentage',
            'operands': [float(value), float(percent)],
            'result': format_result(result)
        })
    
    except ValueError as e:
        return jsonify({'error': str(e)}), 400
    except Exception as e:
        logger.error(f"Percentage error: {e}")
        return jsonify({'error': 'Internal server error'}), 500

@app.route('/modulo', methods=['POST'])
def modulo():
    try:
        data = request.get_json()
        if not data or 'a' not in data or 'b' not in data:
            return jsonify({'error': 'Missing required parameters: a, b'}), 400
        
        a, b = validate_numbers(data['a'], data['b'])
        
        if b == 0:
            return jsonify({'error': 'Modulo by zero is not allowed'}), 400
        
        result = a % b
        
        logger.info(f"Modulo: {a} % {b} = {result}")
        return jsonify({
            'operation': 'modulo',
            'operands': [float(a), float(b)],
            'result': format_result(result)
        })
    
    except ValueError as e:
        return jsonify({'error': str(e)}), 400
    except Exception as e:
        logger.error(f"Modulo error: {e}")
        return jsonify({'error': 'Internal server error'}), 500

@app.route('/', methods=['GET'])
def info():
    return jsonify({
        'service': 'Basic Operations Calculator',
        'version': '1.0.0',
        'endpoints': {
            'add': 'POST /add - {"a": number, "b": number}',
            'subtract': 'POST /subtract - {"a": number, "b": number}',
            'multiply': 'POST /multiply - {"a": number, "b": number}',
            'divide': 'POST /divide - {"a": number, "b": number}',
            'percentage': 'POST /percentage - {"value": number, "percentage": number}',
            'modulo': 'POST /modulo - {"a": number, "b": number}'
        }
    })

@app.errorhandler(404)
def not_found(error):
    return jsonify({'error': 'Endpoint not found'}), 404

@app.errorhandler(405)
def method_not_allowed(error):
    return jsonify({'error': 'Method not allowed'}), 405

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5020, debug=True)