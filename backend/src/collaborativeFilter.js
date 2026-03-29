// User-based Collaborative Filtering with Cosine Similarity

function cosineSimilarity(vecA, vecB, allItems) {
  let dot = 0, normA = 0, normB = 0;
  for (const item of allItems) {
    const a = vecA[item] || 0;
    const b = vecB[item] || 0;
    dot += a * b;
    normA += a * a;
    normB += b * b;
  }
  if (!normA || !normB) return 0;
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

function buildMatrix(purchases) {
  const matrix = {};
  const products = new Set();
  for (const { user_id, product_id, rating } of purchases) {
    if (!matrix[user_id]) matrix[user_id] = {};
    matrix[user_id][product_id] = rating;
    products.add(product_id);
  }
  return { matrix, products: [...products] };
}

// Get top-N recommendations for a user using K nearest neighbors
function recommend(targetUserId, purchases, neighborK = 5, topN = 5) {
  const { matrix, products } = buildMatrix(purchases);
  if (!matrix[targetUserId]) return [];

  const target = matrix[targetUserId];
  const others = Object.keys(matrix).filter(id => +id !== +targetUserId);

  // Find K most similar users
  const neighbors = others
    .map(id => ({ id, sim: cosineSimilarity(target, matrix[id], products) }))
    .filter(s => s.sim > 0)
    .sort((a, b) => b.sim - a.sim)
    .slice(0, neighborK);

  // Aggregate scores for unseen products
  const scores = {};
  const seen = new Set(Object.keys(target).map(Number));

  for (const { id, sim } of neighbors) {
    for (const [pid, rating] of Object.entries(matrix[id])) {
      if (!seen.has(+pid)) {
        scores[pid] = (scores[pid] || 0) + sim * rating;
      }
    }
  }

  return Object.entries(scores)
    .sort((a, b) => b[1] - a[1])
    .slice(0, topN)
    .map(([pid, score]) => ({ productId: +pid, score: +score.toFixed(3) }));
}

// Calculate Precision@N using leave-one-out cross-validation
function calcPrecisionAtN(purchases, maxN = 10, neighborK = 5) {
  const { matrix } = buildMatrix(purchases);
  const users = Object.keys(matrix).filter(id => Object.keys(matrix[id]).length >= 2);

  const results = [];
  for (let n = 1; n <= maxN; n++) {
    let hits = 0;
    for (const userId of users) {
      const prods = Object.keys(matrix[userId]).map(Number);
      const testProd = prods[prods.length - 1]; // hold out last item
      const train = purchases.filter(
        p => !(+p.user_id === +userId && +p.product_id === testProd)
      );
      const recs = recommend(userId, train, neighborK, n);
      if (recs.some(r => r.productId === testProd)) hits++;
    }
    results.push({
      n,
      precision: users.length ? +(hits / users.length).toFixed(3) : 0,
      hits,
      total: users.length,
    });
  }
  return results;
}

module.exports = { recommend, calcPrecisionAtN };
