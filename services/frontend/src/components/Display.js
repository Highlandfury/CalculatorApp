import React from 'react';
import styled from 'styled-components';

const DisplayContainer = styled.div`
  background: #1a1a1a;
  border-radius: 15px;
  padding: 20px;
  margin-bottom: 20px;
  min-height: 80px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  border: 2px solid rgba(102, 126, 234, 0.2);
  position: relative;
  overflow: hidden;
`;

const DisplayValue = styled.div`
  color: #ffffff;
  font-size: 2.5rem;
  font-weight: 300;
  font-family: 'Courier New', monospace;
  text-align: right;
  word-break: break-all;
  line-height: 1.2;
  max-width: 100%;
  
  ${props => props.error && `
    color: #ff6b6b;
    font-size: 1.8rem;
  `}
  
  ${props => props.value.length > 10 && `
    font-size: 2rem;
  `}
  
  ${props => props.value.length > 15 && `
    font-size: 1.5rem;
  `}
`;

const DisplayGlow = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(45deg, 
    rgba(102, 126, 234, 0.1) 0%, 
    rgba(118, 75, 162, 0.1) 100%
  );
  opacity: 0.5;
  pointer-events: none;
`;

const Display = ({ value }) => {
  const isError = value === 'Error' || value === 'NaN' || value === 'Infinity' || value === '-Infinity';
  
  const formatValue = (val) => {
    if (isError) return val;
    
    // Handle very large or very small numbers
    const num = parseFloat(val);
    if (!isNaN(num)) {
      if (Math.abs(num) > 1e15 || (Math.abs(num) < 1e-6 && num !== 0)) {
        return num.toExponential(6);
      }
      // Remove trailing zeros for decimal numbers
      if (val.includes('.')) {
        return parseFloat(val).toString();
      }
    }
    
    return val;
  };

  return (
    <DisplayContainer>
      <DisplayGlow />
      <DisplayValue value={value} error={isError}>
        {formatValue(value)}
      </DisplayValue>
    </DisplayContainer>
  );
};

export default Display;