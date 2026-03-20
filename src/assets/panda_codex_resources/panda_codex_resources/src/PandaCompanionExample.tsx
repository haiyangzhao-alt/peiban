import React, { useEffect, useMemo, useState } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { pandaAssetMap } from './pandaAssetMap';
import { pandaAnimationConfig, PandaState } from './pandaAnimationConfig';

const randomStates: PandaState[] = ['walk', 'wave', 'sit', 'sleep', 'play', 'eat_bamboo'];

export function PandaCompanionExample() {
  const [state, setState] = useState<PandaState>('idle');
  const [frameIndex, setFrameIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      const next = randomStates[Math.floor(Math.random() * randomStates.length)];
      setState(next);
      if (next !== 'walk') {
        setTimeout(() => setState('idle'), pandaAnimationConfig[next].durationMs);
      }
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (state !== 'walk') return;
    const timer = setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % pandaAssetMap.walkFrames.length);
    }, 1000 / pandaAnimationConfig.walk.fps);
    const stop = setTimeout(() => {
      setState('idle');
      setFrameIndex(0);
    }, 2200);
    return () => {
      clearInterval(timer);
      clearTimeout(stop);
    };
  }, [state]);

  const source = useMemo(() => {
    if (state === 'walk') return pandaAssetMap.walkFrames[frameIndex];
    if (state === 'eat_bamboo') return pandaAssetMap.actions.eatBamboo;
    return pandaAssetMap.actions[state] ?? pandaAssetMap.actions.idle;
  }, [state, frameIndex]);

  return (
    <View style={styles.room}>
      <Image source={pandaAssetMap.room.homeCard} style={styles.background} resizeMode="cover" />
      <Pressable
        style={styles.pandaWrap}
        onPress={() => {
          setState((prev) => (prev === 'wave' ? 'play' : 'wave'));
          setTimeout(() => setState('idle'), 1200);
        }}
      >
        <Image source={source} style={styles.panda} resizeMode="contain" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  room: {
    width: 360,
    height: 640,
    overflow: 'hidden',
    borderRadius: 24,
    backgroundColor: '#1d1d1d',
  },
  background: {
    ...StyleSheet.absoluteFillObject,
  },
  pandaWrap: {
    position: 'absolute',
    left: 190,
    top: 300,
    width: 120,
    height: 140,
  },
  panda: {
    width: '100%',
    height: '100%',
  },
});