import React, { useEffect, useRef } from 'react';
import { View, TouchableOpacity, StyleSheet, Vibration, Alert } from 'react-native';
import { useAccelerometer } from 'react-native-sensors';
import { TapGestureHandler, State } from 'react-native-gesture-handler';
import { useDispatch, useSelector } from 'react-redux';
import { sendSOSAlert } from '../../store/slices/sosAlertSlice';

const SHAKE_THRESHOLD = 1500;

const SilentSOSButton = ({ onTrigger }) => {
  const dispatch = useDispatch();
  const sosState = useSelector(state => state.sosAlert);
  const lastShakeTimeRef = useRef(0);
  const doubleTapRef = useRef(null);
  const tapTimeoutRef = useRef(null);
  const tapCountRef = useRef(0);

  // Shake detection using accelerometer
  const subscription = useAccelerometer({
    updateInterval: 100,
  });

  useEffect(() => {
    if (!sosState.triggers.shake) return;

    const subscriptionShake = subscription.subscribe(({ x, y, z }) => {
      const acceleration = Math.abs(x) + Math.abs(y) + Math.abs(z);
      const now = Date.now();
      if (acceleration > SHAKE_THRESHOLD && now - lastShakeTimeRef.current > 2000) {
        lastShakeTimeRef.current = now;
        triggerSOS();
      }
    });

    return () => {
      subscriptionShake.unsubscribe();
    };
  }, [sosState.triggers.shake]);

  const triggerSOS = () => {
    if (sosState.alertStatus === 'sending') return;
    Vibration.vibrate(1000);
    dispatch(sendSOSAlert({
      message: sosState.presetMessage,
      shareLocation: sosState.shareLocation,
      recordAudio: sosState.recordAudio,
    }))
      .unwrap()
      .then(() => {
        Alert.alert('SOS Alert Sent', 'Your SOS alert was sent successfully.');
      })
      .catch(error => {
        Alert.alert('SOS Alert Failed', error || 'Failed to send SOS alert.');
      });
    if (onTrigger) onTrigger();
  };

  const onSingleTap = () => {
    if (!sosState.triggers.doubleTap) return;
    tapCountRef.current += 1;
    if (tapCountRef.current === 2) {
      clearTimeout(tapTimeoutRef.current);
      tapCountRef.current = 0;
      triggerSOS();
    } else {
      tapTimeoutRef.current = setTimeout(() => {
        tapCountRef.current = 0;
      }, 300);
    }
  };

  const onHandlerStateChange = event => {
    if (event.nativeEvent.state === State.END) {
      onSingleTap();
    }
  };

  return (
    <TapGestureHandler
      ref={doubleTapRef}
      onHandlerStateChange={onHandlerStateChange}
      numberOfTaps={1}
      maxDelayMs={300}
    >
      <View style={styles.container}>
        {/* Invisible Button */}
        <TouchableOpacity
          activeOpacity={0.7}
          style={styles.hiddenButton}
          onPress={() => {
            if (sosState.triggers.hiddenButton) {
              triggerSOS();
            }
          }}
          accessible={true}
          accessibilityLabel="Silent SOS Button"
          accessibilityHint="Double tap, shake, or press to trigger SOS alert"
        />
      </View>
    </TapGestureHandler>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 40,
    right: 20,
    width: 60,
    height: 60,
    zIndex: 1000,
  },
  hiddenButton: {
    flex: 1,
    backgroundColor: 'transparent',
  },
});

export default SilentSOSButton;
