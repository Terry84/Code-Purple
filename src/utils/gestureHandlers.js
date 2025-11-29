import { useRef, useEffect } from 'react';
import { Alert } from 'react-native';
import { accelerometer, setUpdateIntervalForType, SensorTypes } from 'react-native-sensors';

export const useDoubleTap = (callback, delay = 300) => {
  const lastTap = useRef(null);

  const onTap = () => {
    const now = Date.now();
    if (lastTap.current && (now - lastTap.current) < delay) {
      callback();
    }
    lastTap.current = now;
  };

  return onTap;
};

export const useShakeDetection = (callback, threshold = 1500) => {
  useEffect(() => {
    setUpdateIntervalForType(SensorTypes.accelerometer, 100);
    const subscription = accelerometer.subscribe(({ x, y, z }) => {
      const acceleration = Math.abs(x) + Math.abs(y) + Math.abs(z);
      if (acceleration > threshold) {
        callback();
      }
    });
    return () => subscription.unsubscribe();
  }, [callback, threshold]);
};
