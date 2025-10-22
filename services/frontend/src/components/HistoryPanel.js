import React, { useState } from 'react';
import styled from 'styled-components';
import { History, Trash2, RefreshCw, ChevronDown, ChevronUp } from 'lucide-react';

const HistoryContainer = styled.div`
  background: rgba(255, 255, 255, 0.95);
  border-radius: 20px;
  padding: 20px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  width: 350px;
  max-height: 600px;
  display: flex;
  flex-direction: column;
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
  padding-bottom: 15px;
  border-bottom: 2px solid rgba(102, 126, 234, 0.1);
`;

const Title = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 1.2rem;
  font-weight: 600;
  color: #333;
`;

const Controls = styled.div`
  display: flex;
  gap: 8px;
`;

const IconButton = styled.button`
  padding: 8px;
  border: none;
  border-radius: 8px;
  background: rgba(102, 126, 234, 0.1);
  color: #667eea;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &:hover {
    background: rgba(102, 126, 234, 0.2);
    transform: translateY(-1px);
  }
  
  &:active {
    transform: translateY(0);
  }
`;

const HistoryList = styled.div`
  flex: 1;
  overflow-y: auto;
  max-height: 400px;
  
  &::-webkit-scrollbar {
    width: 6px;
  }
  
  &::-webkit-scrollbar-track {
    background: rgba(102, 126, 234, 0.1);
    border-radius: 3px;
  }
  
  &::-webkit-scrollbar-thumb {
    background: rgba(102, 126, 234, 0.3);
    border-radius: 3px;
  }
  
  &::-webkit-scrollbar-thumb:hover {
    background: rgba(102, 126, 234, 0.5);
  }
`;

const HistoryItem = styled.div`
  padding: 12px;
  margin-bottom: 8px;
  background: ${props => props.expanded ? 'rgba(102, 126, 234, 0.05)' : 'rgba(248, 249, 250, 0.8)'};
  border-radius: 10px;
  border: 1px solid rgba(102, 126, 234, 0.1);
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background: rgba(102, 126, 234, 0.05);
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }
`;

const Expression = styled.div`
  font-family: 'Courier New', monospace;
  font-size: 0.9rem;
  color: #333;
  margin-bottom: 4px;
  word-break: break-all;
`;

const Result = styled.div`
  font-family: 'Courier New', monospace;
  font-size: 1.1rem;
  font-weight: 600;
  color: #667eea;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Timestamp = styled.div`
  font-size: 0.7rem;
  color: #666;
  margin-top: 8px;
  display: ${props => props.expanded ? 'block' : 'none'};
`;

const Details = styled.div`
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px solid rgba(102, 126, 234, 0.1);
  font-size: 0.8rem;
  color: #666;
  display: ${props => props.expanded ? 'block' : 'none'};
`;

const EmptyState = styled.div`
  text-align: center;
  color: #666;
  font-style: italic;
  padding: 40px 20px;
  
  svg {
    margin-bottom: 10px;
    opacity: 0.5;
  }
`;

const HistoryPanel = ({ history, onClearHistory, onRefreshHistory }) => {
  const [expandedItems, setExpandedItems] = useState(new Set());

  const toggleExpanded = (id) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedItems(newExpanded);
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleString();
  };

  const formatOperands = (operands) => {
    if (!operands || !Array.isArray(operands)) return '';
    return operands.map(op => typeof op === 'number' ? op.toString() : op).join(', ');
  };

  return (
    <HistoryContainer>
      <Header>
        <Title>
          <History size={20} />
          History
        </Title>
        <Controls>
          <IconButton onClick={onRefreshHistory} title="Refresh">
            <RefreshCw size={16} />
          </IconButton>
          <IconButton onClick={onClearHistory} title="Clear All">
            <Trash2 size={16} />
          </IconButton>
        </Controls>
      </Header>
      
      <HistoryList>
        {history.length === 0 ? (
          <EmptyState>
            <History size={40} />
            <div>No calculations yet</div>
          </EmptyState>
        ) : (
          history.map((item) => {
            const isExpanded = expandedItems.has(item._id);
            return (
              <HistoryItem
                key={item._id}
                expanded={isExpanded}
                onClick={() => toggleExpanded(item._id)}
              >
                <Expression>{item.expression}</Expression>
                <Result>
                  <span>= {item.result}</span>
                  {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </Result>
                
                <Timestamp expanded={isExpanded}>
                  {formatTimestamp(item.timestamp)}
                </Timestamp>
                
                <Details expanded={isExpanded}>
                  <div><strong>Operation:</strong> {item.operation}</div>
                  <div><strong>Operands:</strong> {formatOperands(item.operands)}</div>
                  {item.sessionId && (
                    <div><strong>Session:</strong> {item.sessionId}</div>
                  )}
                </Details>
              </HistoryItem>
            );
          })
        )}
      </HistoryList>
    </HistoryContainer>
  );
};

export default HistoryPanel;