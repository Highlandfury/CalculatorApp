import { useState, useCallback } from 'react';
import { basicOperations, scientificOperations, historyAPI } from '../services/api';
import toast from 'react-hot-toast';

export const useCalculator = () => {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);
  const [isScientificMode, setIsScientificMode] = useState(false);
  const [angleMode, setAngleMode] = useState('radians'); // radians or degrees
  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const inputNumber = useCallback((num) => {
    if (waitingForOperand) {
      setDisplay(String(num));
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? String(num) : display + num);
    }
  }, [display, waitingForOperand]);

  const inputDecimal = useCallback(() => {
    if (waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.');
    }
  }, [display, waitingForOperand]);

  const clear = useCallback(() => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  }, []);

  const clearEntry = useCallback(() => {
    setDisplay('0');
  }, []);

  const performOperation = useCallback(async (nextOperation) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const currentValue = previousValue || 0;
      
      try {
        setIsLoading(true);
        let response;
        let expression = '';
        
        switch (operation) {
          case '+':
            response = await basicOperations.add(currentValue, inputValue);
            expression = `${currentValue} + ${inputValue}`;
            break;
          case '-':
            response = await basicOperations.subtract(currentValue, inputValue);
            expression = `${currentValue} - ${inputValue}`;
            break;
          case '*':
            response = await basicOperations.multiply(currentValue, inputValue);
            expression = `${currentValue} × ${inputValue}`;
            break;
          case '/':
            response = await basicOperations.divide(currentValue, inputValue);
            expression = `${currentValue} ÷ ${inputValue}`;
            break;
          case '%':
            response = await basicOperations.modulo(currentValue, inputValue);
            expression = `${currentValue} % ${inputValue}`;
            break;
          case '^':
            response = await scientificOperations.power(currentValue, inputValue);
            expression = `${currentValue} ^ ${inputValue}`;
            break;
          default:
            return;
        }

        const result = response.data.result;
        setDisplay(String(result));
        setPreviousValue(result);

        // Save to history
        await saveToHistory({
          operation: response.data.operation,
          operands: response.data.operands || [currentValue, inputValue],
          result,
          expression: `${expression} = ${result}`
        });

      } catch (error) {
        console.error('Operation error:', error);
        toast.error(error.response?.data?.error || 'Calculation failed');
        setDisplay('Error');
      } finally {
        setIsLoading(false);
      }
    }

    setWaitingForOperand(true);
    setOperation(nextOperation);
  }, [display, previousValue, operation]);

  const performScientificOperation = useCallback(async (func) => {
    const inputValue = parseFloat(display);
    
    try {
      setIsLoading(true);
      let response;
      let expression = '';

      switch (func) {
        case 'sin':
          response = await scientificOperations.sin(inputValue, angleMode);
          expression = `sin(${inputValue}${angleMode === 'degrees' ? '°' : ''})`;
          break;
        case 'cos':
          response = await scientificOperations.cos(inputValue, angleMode);
          expression = `cos(${inputValue}${angleMode === 'degrees' ? '°' : ''})`;
          break;
        case 'tan':
          response = await scientificOperations.tan(inputValue, angleMode);
          expression = `tan(${inputValue}${angleMode === 'degrees' ? '°' : ''})`;
          break;
        case 'log':
          response = await scientificOperations.log(inputValue);
          expression = `log(${inputValue})`;
          break;
        case 'ln':
          response = await scientificOperations.ln(inputValue);
          expression = `ln(${inputValue})`;
          break;
        case 'sqrt':
          response = await scientificOperations.sqrt(inputValue);
          expression = `√${inputValue}`;
          break;
        case 'factorial':
          response = await scientificOperations.factorial(inputValue);
          expression = `${inputValue}!`;
          break;
        case 'exp':
          response = await scientificOperations.exp(inputValue);
          expression = `e^${inputValue}`;
          break;
        default:
          return;
      }

      const result = response.data.result;
      setDisplay(String(result));
      setPreviousValue(result);
      setWaitingForOperand(true);

      // Save to history
      await saveToHistory({
        operation: response.data.operation,
        operands: [inputValue],
        result,
        expression: `${expression} = ${result}`
      });

    } catch (error) {
      console.error('Scientific operation error:', error);
      toast.error(error.response?.data?.error || 'Calculation failed');
      setDisplay('Error');
    } finally {
      setIsLoading(false);
    }
  }, [display, angleMode]);

  const calculate = useCallback(() => {
    performOperation(null);
  }, [performOperation]);

  const saveToHistory = useCallback(async (calculation) => {
    try {
      await historyAPI.saveCalculation({
        ...calculation,
        sessionId: 'default'
      });
      // Refresh history after saving
      loadHistory();
    } catch (error) {
      console.error('Failed to save to history:', error);
    }
  }, []);

  const loadHistory = useCallback(async () => {
    try {
      const response = await historyAPI.getHistory();
      setHistory(response.data.calculations || []);
    } catch (error) {
      console.error('Failed to load history:', error);
    }
  }, []);

  const clearHistory = useCallback(async () => {
    try {
      await historyAPI.clearHistory();
      setHistory([]);
      toast.success('History cleared');
    } catch (error) {
      console.error('Failed to clear history:', error);
      toast.error('Failed to clear history');
    }
  }, []);

  const toggleScientificMode = useCallback(() => {
    setIsScientificMode(!isScientificMode);
  }, [isScientificMode]);

  const toggleAngleMode = useCallback(() => {
    setAngleMode(angleMode === 'radians' ? 'degrees' : 'radians');
  }, [angleMode]);

  return {
    display,
    isScientificMode,
    angleMode,
    history,
    isLoading,
    inputNumber,
    inputDecimal,
    clear,
    clearEntry,
    performOperation,
    performScientificOperation,
    calculate,
    loadHistory,
    clearHistory,
    toggleScientificMode,
    toggleAngleMode,
  };
};