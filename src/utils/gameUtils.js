// Game data validation utility
export const validateGameNode = (node) => {
  const errors = [];
  
  if (!node.id) errors.push('Node must have an id');
  if (!node.title) errors.push('Node must have a title');
  if (!node.type || !['choice', 'consequence', 'ending', 'chance'].includes(node.type)) {
    errors.push('Node must have a valid type');
  }
  
  if (node.type === 'choice') {
    if (!node.options || !Array.isArray(node.options) || node.options.length === 0) {
      errors.push('Choice node must have options array');
    }
    
    node.options?.forEach((option, index) => {
      if (!option.id) errors.push(`Option ${index} must have an id`);
      if (!option.label) errors.push(`Option ${index} must have a label`);
      if (!option.nextNode) errors.push(`Option ${index} must have a nextNode`);
    });
  }
  
  return errors;
};

export const validateGameStructure = (game) => {
  const errors = [];
  
  if (!game.id) errors.push('Game must have an id');
  if (!game.title) errors.push('Game must have a title');
  if (!game.description) errors.push('Game must have a description');
  if (!game.nodes || typeof game.nodes !== 'object') {
    errors.push('Game must have a nodes object');
    return errors;
  }
  
  const startNodeId = `${game.id}_start`;
  if (!game.nodes[startNodeId]) {
    errors.push(`Game must have a start node with id: ${startNodeId}`);
  }
  
  // Validate each node
  Object.values(game.nodes).forEach(node => {
    const nodeErrors = validateGameNode(node);
    errors.push(...nodeErrors.map(err => `Node ${node.id}: ${err}`));
  });
  
  // Check for orphaned nodes (nodes that can't be reached)
  const reachableNodes = new Set();
  const findReachableNodes = (nodeId) => {
    if (reachableNodes.has(nodeId)) return;
    reachableNodes.add(nodeId);
    
    const node = game.nodes[nodeId];
    if (!node) return;
    
    if (node.options) {
      node.options.forEach(option => {
        findReachableNodes(option.nextNode);
      });
    }
    
    if (node.nextChoice?.options) {
      node.nextChoice.options.forEach(option => {
        findReachableNodes(option.nextNode);
      });
    }
    
    if (node.outcomes) {
      node.outcomes.forEach(outcome => {
        findReachableNodes(outcome.nextNode);
      });
    }
  };
  
  findReachableNodes(startNodeId);
  
  Object.keys(game.nodes).forEach(nodeId => {
    if (!reachableNodes.has(nodeId)) {
      errors.push(`Unreachable node: ${nodeId}`);
    }
  });
  
  // Check for broken references
  Object.values(game.nodes).forEach(node => {
    if (node.options) {
      node.options.forEach(option => {
        if (!game.nodes[option.nextNode]) {
          errors.push(`Node ${node.id} references non-existent node: ${option.nextNode}`);
        }
      });
    }
    
    if (node.nextChoice?.options) {
      node.nextChoice.options.forEach(option => {
        if (!game.nodes[option.nextNode]) {
          errors.push(`Node ${node.id} references non-existent node: ${option.nextNode}`);
        }
      });
    }
  });
  
  return errors;
};

// Analytics utilities
export const exportGameData = (decisions, valueProfile) => {
  const timestamp = new Date().toISOString();
  return {
    exportedAt: timestamp,
    decisions: decisions.map(decision => ({
      id: decision.id,
      gameId: decision.gameId,
      nodeId: decision.nodeId,
      choiceId: decision.choice.id,
      valueTags: decision.choice.valueTags,
      rationale: decision.rationale,
      confidence: decision.confidence,
      timestamp: decision.timestamp
    })),
    valueProfile,
    summary: {
      totalDecisions: decisions.length,
      averageConfidence: decisions.reduce((sum, d) => sum + d.confidence, 0) / decisions.length || 0,
      mostCommonValue: Object.entries(valueProfile).sort(([,a], [,b]) => b - a)[0]?.[0],
      gamesSummary: decisions.reduce((acc, d) => {
        acc[d.gameId] = (acc[d.gameId] || 0) + 1;
        return acc;
      }, {})
    }
  };
};

export const downloadGameData = (data, filename = 'moral-choice-data.json') => {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

// Statistical analysis utilities
export const calculateValueDiversity = (valueProfile) => {
  const values = Object.values(valueProfile);
  const total = values.reduce((sum, val) => sum + val, 0);
  if (total === 0) return 0;
  
  // Calculate Shannon diversity index
  const probabilities = values.map(val => val / total).filter(p => p > 0);
  return -probabilities.reduce((sum, p) => sum + p * Math.log2(p), 0);
};

export const findValueClusters = (decisions) => {
  // Group decisions by similar value combinations
  const clusters = {};
  
  decisions.forEach(decision => {
    const valueKey = decision.choice.valueTags?.sort().join(',') || 'none';
    if (!clusters[valueKey]) {
      clusters[valueKey] = [];
    }
    clusters[valueKey].push(decision);
  });
  
  return Object.entries(clusters)
    .map(([values, decisionList]) => ({
      values: values.split(',').filter(v => v !== 'none'),
      count: decisionList.length,
      averageConfidence: decisionList.reduce((sum, d) => sum + d.confidence, 0) / decisionList.length,
      decisions: decisionList
    }))
    .sort((a, b) => b.count - a.count);
};