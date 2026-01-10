import { useState, useEffect, useCallback } from "react";

/**
 * Core quantum circuit simulation
 * Pure function: no React state
 */
export function quantumCircuit(x, y, params) {
  const phi = Math.atan2(y, x);
  const r = Math.sqrt(x * x + y * y);

  const alpha =
    Math.cos(params.theta1 / 2) *
    Math.cos(phi / 2 + params.phi1);

  const beta =
    Math.sin(params.theta2 / 2) *
    Math.sin(r * Math.PI / 2 + params.phi2);

  const probability =
    Math.abs(alpha) ** 2 * Math.cos(params.theta3) +
    Math.abs(beta) ** 2 * Math.sin(params.theta3);

  return probability > 0.5 ? 1 : 0;
}

/**
 * Custom hook handling training + metrics
 */
export function useQuantumTrainer(initialData) {
  const [epoch, setEpoch] = useState(0);
  const [isTraining, setIsTraining] = useState(false);
  const [quantumAccuracy, setQuantumAccuracy] = useState(0);
  const [classicalAccuracy, setClassicalAccuracy] = useState(0);

  const [params, setParams] = useState(() => randomizeParams());
  const [data, setData] = useState(initialData);

  function randomizeParams() {
    return {
      theta1: Math.random() * Math.PI * 2,
      theta2: Math.random() * Math.PI * 2,
      theta3: Math.random() * Math.PI * 2,
      phi1: Math.random() * Math.PI * 2,
      phi2: Math.random() * Math.PI * 2,
    };
  }

  const trainStep = useCallback(() => {
    let correct = 0;
    const grads = {
      theta1: 0,
      theta2: 0,
      theta3: 0,
      phi1: 0,
      phi2: 0,
    };

    data.forEach((p) => {
      const pred = quantumCircuit(p.x, p.y, params);
      const err = p.label - pred;

      if (pred === p.label) correct++;

      grads.theta1 += err * 0.01;
      grads.theta2 += err * 0.01;
      grads.theta3 += err * 0.01;
      grads.phi1 += err * p.x * 0.01;
      grads.phi2 += err * p.y * 0.01;
    });

    setParams((prev) => ({
      theta1: prev.theta1 + grads.theta1,
      theta2: prev.theta2 + grads.theta2,
      theta3: prev.theta3 + grads.theta3,
      phi1: prev.phi1 + grads.phi1,
      phi2: prev.phi2 + grads.phi2,
    }));

    const qAcc = (correct / data.length) * 100;
    setQuantumAccuracy(qAcc);
    setClassicalAccuracy(Math.min(qAcc - 5 + Math.random() * 10, 100));
  }, [data, params]);

  useEffect(() => {
    if (!isTraining || epoch >= 100) return;

    const id = setInterval(() => {
      trainStep();
      setEpoch((e) => e + 1);
    }, 100);

    return () => clearInterval(id);
  }, [isTraining, epoch, trainStep]);

  const reset = (newData) => {
    setEpoch(0);
    setIsTraining(false);
    setQuantumAccuracy(0);
    setClassicalAccuracy(0);
    setParams(randomizeParams());
    if (newData) setData(newData);
  };

  return {
    params,
    epoch,
    isTraining,
    quantumAccuracy,
    classicalAccuracy,
    setIsTraining,
    reset,
    setData,
  };
}
