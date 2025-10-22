import React from 'react';
import styled from 'styled-components';

const GridContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(${props => props.isScientific ? 6 : 4}, 1fr);
  gap: 12px;
  width: 100%;
`;

const Button = styled.button`
  padding: 20px;
  border: none;
  border-radius: 12px;
  font-size: 1.2rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  min-height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  
  ${props => {
    switch (props.variant) {
      case 'number':
        return `
          background: #f8f9fa;
          color: #333;
          &:hover {
            background: #e9ecef;
            transform: translateY(-2px);
          }
          &:active {
            transform: translateY(0);
          }
        `;
      case 'operator':
        return `
          background: #667eea;
          color: white;
          &:hover {
            background: #5a6fd8;
            transform: translateY(-2px);
          }
          &:active {
            transform: translateY(0);
          }
        `;
      case 'equals':
        return `
          background: #51cf66;
          color: white;
          grid-column: span 2;
          &:hover {
            background: #40c057;
            transform: translateY(-2px);
          }
          &:active {
            transform: translateY(0);
          }
        `;
      case 'clear':
        return `
          background: #ff6b6b;
          color: white;
          &:hover {
            background: #ff5252;
            transform: translateY(-2px);
          }
          &:active {
            transform: translateY(0);
          }
        `;
      case 'scientific':
        return `
          background: #764ba2;
          color: white;
          font-size: 0.9rem;
          &:hover {
            background: #6a4190;
            transform: translateY(-2px);
          }
          &:active {
            transform: translateY(0);
          }
        `;
      default:
        return `
          background: #f8f9fa;
          color: #333;
          &:hover {
            background: #e9ecef;
            transform: translateY(-2px);
          }
          &:active {
            transform: translateY(0);
          }
        `;
    }
  }}
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    &:hover {
      transform: none;
    }
  }
`;

const ButtonGrid = ({
  isScientificMode,
  onNumberClick,
  onDecimalClick,
  onOperationClick,
  onScientificClick,
  onEqualsClick,
  onClearClick,
  onClearEntryClick,
}) => {
  const basicButtons = [
    { label: 'C', variant: 'clear', onClick: onClearClick },
    { label: 'CE', variant: 'clear', onClick: onClearEntryClick },
    { label: '%', variant: 'operator', onClick: () => onOperationClick('%') },
    { label: '÷', variant: 'operator', onClick: () => onOperationClick('/') },
    
    { label: '7', variant: 'number', onClick: () => onNumberClick('7') },
    { label: '8', variant: 'number', onClick: () => onNumberClick('8') },
    { label: '9', variant: 'number', onClick: () => onNumberClick('9') },
    { label: '×', variant: 'operator', onClick: () => onOperationClick('*') },
    
    { label: '4', variant: 'number', onClick: () => onNumberClick('4') },
    { label: '5', variant: 'number', onClick: () => onNumberClick('5') },
    { label: '6', variant: 'number', onClick: () => onNumberClick('6') },
    { label: '−', variant: 'operator', onClick: () => onOperationClick('-') },
    
    { label: '1', variant: 'number', onClick: () => onNumberClick('1') },
    { label: '2', variant: 'number', onClick: () => onNumberClick('2') },
    { label: '3', variant: 'number', onClick: () => onNumberClick('3') },
    { label: '+', variant: 'operator', onClick: () => onOperationClick('+') },
    
    { label: '0', variant: 'number', onClick: () => onNumberClick('0'), span: 2 },
    { label: '.', variant: 'number', onClick: onDecimalClick },
    { label: '=', variant: 'equals', onClick: onEqualsClick },
  ];

  const scientificButtons = [
    { label: 'sin', variant: 'scientific', onClick: () => onScientificClick('sin') },
    { label: 'cos', variant: 'scientific', onClick: () => onScientificClick('cos') },
    { label: 'tan', variant: 'scientific', onClick: () => onScientificClick('tan') },
    { label: 'log', variant: 'scientific', onClick: () => onScientificClick('log') },
    { label: 'ln', variant: 'scientific', onClick: () => onScientificClick('ln') },
    { label: '√', variant: 'scientific', onClick: () => onScientificClick('sqrt') },
    
    { label: 'x²', variant: 'scientific', onClick: () => onOperationClick('^') },
    { label: 'xʸ', variant: 'scientific', onClick: () => onOperationClick('^') },
    { label: 'n!', variant: 'scientific', onClick: () => onScientificClick('factorial') },
    { label: 'eˣ', variant: 'scientific', onClick: () => onScientificClick('exp') },
    { label: 'C', variant: 'clear', onClick: onClearClick },
    { label: 'CE', variant: 'clear', onClick: onClearEntryClick },
    
    { label: '(', variant: 'operator', onClick: () => {} }, // Placeholder for future implementation
    { label: ')', variant: 'operator', onClick: () => {} }, // Placeholder for future implementation
    { label: '%', variant: 'operator', onClick: () => onOperationClick('%') },
    { label: '÷', variant: 'operator', onClick: () => onOperationClick('/') },
    { label: '7', variant: 'number', onClick: () => onNumberClick('7') },
    { label: '8', variant: 'number', onClick: () => onNumberClick('8') },
    
    { label: '9', variant: 'number', onClick: () => onNumberClick('9') },
    { label: '×', variant: 'operator', onClick: () => onOperationClick('*') },
    { label: '4', variant: 'number', onClick: () => onNumberClick('4') },
    { label: '5', variant: 'number', onClick: () => onNumberClick('5') },
    { label: '6', variant: 'number', onClick: () => onNumberClick('6') },
    { label: '−', variant: 'operator', onClick: () => onOperationClick('-') },
    
    { label: '1', variant: 'number', onClick: () => onNumberClick('1') },
    { label: '2', variant: 'number', onClick: () => onNumberClick('2') },
    { label: '3', variant: 'number', onClick: () => onNumberClick('3') },
    { label: '+', variant: 'operator', onClick: () => onOperationClick('+') },
    { label: '0', variant: 'number', onClick: () => onNumberClick('0'), span: 2 },
    
    { label: '.', variant: 'number', onClick: onDecimalClick },
    { label: '=', variant: 'equals', onClick: onEqualsClick },
  ];

  const buttons = isScientificMode ? scientificButtons : basicButtons;

  return (
    <GridContainer isScientific={isScientificMode}>
      {buttons.map((button, index) => (
        <Button
          key={index}
          variant={button.variant}
          onClick={button.onClick}
          style={button.span ? { gridColumn: `span ${button.span}` } : {}}
          disabled={button.label === '(' || button.label === ')'}
        >
          {button.label}
        </Button>
      ))}
    </GridContainer>
  );
};

export default ButtonGrid;