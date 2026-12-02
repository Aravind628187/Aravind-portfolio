/** Lloyd's algorithm with deterministic farthest-first seeds (Euclidean distance). */
export function kMeans(points, k, maxIterations = 100) {
  if (!Number.isInteger(k) || k < 1 || k > points.length) throw new Error('Choose between 1 and the number of data points.');
  if (points.some(p => !Number.isFinite(p.x) || !Number.isFinite(p.y))) throw new Error('Coordinates must be finite numbers.');
  const distance = (a, b) => (a.x - b.x) ** 2 + (a.y - b.y) ** 2;
  let centroids = [{ ...points[0] }];
  while (centroids.length < k) {
    let best = points[0], farthest = -1;
    for (const point of points) {
      const nearest = Math.min(...centroids.map(c => distance(point, c)));
      if (nearest > farthest) { farthest = nearest; best = point; }
    }
    if (farthest === 0) throw new Error('Add more distinct points or reduce the cluster count.');
    centroids.push({ ...best });
  }
  let assignments = [], iterations = 0, converged = false;
  while (iterations < maxIterations) {
    const next = points.map(p => {
      let index = 0;
      for (let j = 1; j < k; j++) if (distance(p, centroids[j]) < distance(p, centroids[index])) index = j;
      return index;
    });
    converged = next.every((a, i) => a === assignments[i]);
    assignments = next;
    centroids = centroids.map((old, index) => {
      const group = points.filter((_, i) => assignments[i] === index);
      return group.length ? { x: group.reduce((s, p) => s + p.x, 0) / group.length, y: group.reduce((s, p) => s + p.y, 0) / group.length } : old;
    });
    iterations++;
    if (converged) break;
  }
  const inertia = points.reduce((sum, p, i) => sum + distance(p, centroids[assignments[i]]), 0);
  return { centroids, assignments, iterations, inertia, converged };
}

/** Ordinary least squares with an intercept. R² is undefined for constant y. */
export function linearRegression(points) {
  if (points.length < 2) throw new Error('Add at least two points.');
  if (points.some(p => !Number.isFinite(p.x) || !Number.isFinite(p.y))) throw new Error('Coordinates must be finite numbers.');
  const meanX = points.reduce((s, p) => s + p.x, 0) / points.length;
  const meanY = points.reduce((s, p) => s + p.y, 0) / points.length;
  const xx = points.reduce((s, p) => s + (p.x - meanX) ** 2, 0);
  if (xx < 1e-12) throw new Error('Use at least two distinct x coordinates.');
  const slope = points.reduce((s, p) => s + (p.x - meanX) * (p.y - meanY), 0) / xx;
  const intercept = meanY - slope * meanX;
  const predictions = points.map(p => slope * p.x + intercept);
  const sse = points.reduce((s, p, i) => s + (p.y - predictions[i]) ** 2, 0);
  const sst = points.reduce((s, p) => s + (p.y - meanY) ** 2, 0);
  return { slope, intercept, predictions, rmse: Math.sqrt(sse / points.length), r2: sst < 1e-12 ? null : 1 - sse / sst };
}

export function tokenize(text) {
  return text.toLocaleLowerCase('en').match(/[\p{L}\p{N}][\p{L}\p{M}\p{N}]*/gu) || [];
}

/** Two-document, smoothed TF-IDF; no stemming, stop words, embeddings, or LLM. */
export function textSimilarity(a, b) {
  const docs = [tokenize(a), tokenize(b)];
  if (docs.some(d => !d.length)) throw new Error('Enter at least one word in both text samples.');
  const vocabulary = [...new Set(docs.flat())];
  const vectors = docs.map(tokens => vocabulary.map(term => {
    const tf = tokens.filter(t => t === term).length / tokens.length;
    const df = docs.filter(d => d.includes(term)).length;
    return tf * (Math.log(3 / (1 + df)) + 1);
  }));
  const dot = vectors[0].reduce((s, v, i) => s + v * vectors[1][i], 0);
  const norm = vector => Math.sqrt(vector.reduce((s, v) => s + v * v, 0));
  const score = Math.max(0, Math.min(1, dot / (norm(vectors[0]) * norm(vectors[1]))));
  return { score, shared: vocabulary.filter(t => docs.every(d => d.includes(t))), vocabularySize: vocabulary.length, wordCounts: docs.map(d => d.length) };
}
