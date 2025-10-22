import React, { useEffect } from 'react';
import styled from 'styled-components';
import { Calculator as CalcIcon, History, Settings } from 'lucide-react';
import { useCalculator } from '../hooks/useCalculator';
import Display from './Display';
import ButtonGrid from './ButtonGrid';
import HistoryPanel from './HistoryPanel';
import toast from 'react-hot-toast';

const CalculatorContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 100vh;
  padding: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 30px;
  color: white;
  
  h1 {
    font-size: 2.5rem;
    font-weight: 300;
    margin: 0;
  }
`;

const MainContent = styled.div`
  display: flex;
  gap: 30px;
  align-items: flex-start;
  flex-wrap: wrap;
  justify-content: center;
  width: 100%;
  max-width: 1200px;
`;

const CalculatorPanel = styled.div`
  background: rgba(255, 255, 255, 0.95);
  border-radius: 20px;
  padding: 30px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  min-width: 400px;
`;

const ModeToggle = styled.div`
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
  justify-content: center;
`;

const ModeButton = styled.button`
  padding: 8px 16px;
  border: none;
  border-radius: 20px;
  background: ${props => props.active ? '#667eea' : 'rgba(102, 126, 234, 0.1)'};
  color: ${props => props.active ? 'white' : '#667eea'};
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background: ${props => props.active ? '#5a6fd8' : 'rgba(102, 126, 234, 0.2)'};
  }
`;

const AngleToggle = styled.button`
  position: absolute;
  top: 20px;
  right: 20px;
  padding: 6px 12px;
  border: none;
  border-radius: 15px;
  background: rgba(102, 126, 234, 0.1);
  color: #667eea;
  font-size: 0.8rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background: rgba(102, 126, 234, 0.2);
  }
`;

const LoadingOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 20px;
  z-index: 10;
  
  &::after {
    content: '';
    width: 40px;
    height: 40px;
    border: 3px solid #667eea;
    border-top: 3px solid transparent;
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

const Calculator = () => {
  const {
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
  } = useCalculator();

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  useEffect(() => {
    const handleKeyPress = (event) => {
      const { key } = event;
      
      if (key >= '0' && key <= '9') {
        inputNumber(key);
      } else if (key === '.') {
        inputDecimal();
      } else if (key === '+') {
        performOperation('+');
      } else if (key === '-') {
        performOperation('-');
      } else if (key === '*') {
        performOperation('*');
      } else if (key === '/') {
        event.preventDefault();
        performOperation('/');
      } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculate();
      } else if (key === 'Escape' || key === 'c' || key === 'C') {
        clear();
      } else if (key === 'Backspace') {
        clearEntry();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [inputNumber, inputDecimal, performOperation, calculate, clear, clearEntry]);

  return (
    <CalculatorContainer>
      <Header>
        <CalcIcon size={40} />
        <h1>Calculator</h1>
      </Header>
      
      <MainContent>
        <CalculatorPanel style={{ position: 'relative' }}>
          {isLoading && <LoadingOverlay />}
          
          {isScientificMode && (
            <AngleToggle onClick={toggleAngleMode}>
              {angleMode.toUpperCase()}
            </AngleToggle>
          )}
          
          <ModeToggle>
            <ModeButton 
              active={!isScientificMode} 
              onClick={() => !isScientificMode || toggleScientificMode()}
            >
              Basic
            </ModeButton>
            <ModeButton 
              active={isScientificMode} 
              onClick={() => isScientificMode || toggleScientificMode()}
            >
              Scientific
            </ModeButton>
          </ModeToggle>
          
          <Display value={display} />
          
          <ButtonGrid
            isScientificMode={isScientificMode}
            onNumberClick={inputNumber}
            onDecimalClick={inputDecimal}
            onOperationClick={performOperation}
            onScientificClick={performScientificOperation}
            onEqualsClick={calculate}
            onClearClick={clear}
            onClearEntryClick={clearEntry}
          />
        </CalculatorPanel>
        
        <HistoryPanel
          history={history}
          onClearHistory={clearHistory}
          onRefreshHistory={loadHistory}
        />
      </MainContent>
    </CalculatorContainer>
  );
};

export default Calculator;