import React from 'react';
import { View, StyleSheet, Text, PanResponder, Dimensions } from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';
import { COLORS, TYPOGRAPHY } from '../theme';

interface CircularSliderProps {
  min: number;
  max: number;
  value: number;
  onChange: (value: number) => void;
  size?: number;
  strokeWidth?: number;
  onActive?: (isActive: boolean) => void;
}

const { width } = Dimensions.get('window');

const CircularSlider: React.FC<CircularSliderProps> = ({
  min,
  max,
  value,
  onChange,
  size = width * 0.75,
  strokeWidth = 32,
  onActive,
}) => {
  const center = size / 2;
  const radius = (size - strokeWidth) / 2;

  // We want a semi-circle/arch like in the design.
  const startAngle = 225;
  const endAngle = 495;

  const polarToCartesian = (centerX: number, centerY: number, radius: number, angleInDegrees: number) => {
    const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0;
    return {
      x: centerX + radius * Math.cos(angleInRadians),
      y: centerY + radius * Math.sin(angleInRadians),
    };
  };

  const describeArc = (x: number, y: number, radius: number, startAngle: number, endAngle: number) => {
    if (startAngle === endAngle) return '';
    const start = polarToCartesian(x, y, radius, endAngle);
    const end = polarToCartesian(x, y, radius, startAngle);
    const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';
    return [`M`, start.x, start.y, `A`, radius, radius, 0, largeArcFlag, 0, end.x, end.y].join(' ');
  };

  const getAngle = (x: number, y: number) => {
    const dx = x - center;
    const dy = y - center;
    let angle = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
    if (angle < 0) angle += 360;
    return angle;
  };

  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderGrant: () => {
      onActive?.(true);
    },
    onPanResponderRelease: () => {
      onActive?.(false);
    },
    onPanResponderTerminate: () => {
      onActive?.(false);
    },
    onPanResponderMove: (event, gestureState) => {
      const { locationX, locationY } = event.nativeEvent;
      let angle = getAngle(locationX, locationY);

      if (angle < 180) angle += 360;
      
      if (angle >= 225 && angle <= 495) {
        const percentage = (angle - 225) / (495 - 225);
        const newValue = Math.round(min + percentage * (max - min));
        onChange(newValue);
      } else {
        if (angle > 495) onChange(max);
        if (angle < 225) onChange(min);
      }
    },
  });

  const currentAngle = 225 + ((value - min) / (max - min)) * (495 - 225);
  const handlePos = polarToCartesian(center, center, radius, currentAngle);
  const maxPos = polarToCartesian(center, center, radius, 495);
  
  const handleRadius = 22;

  return (
    <View style={{ width: size, height: size * 0.8 }}>
      <Svg width={size} height={size}>
        {/* Background Arc */}
        <Path
          d={describeArc(center, center, radius, 225, 495)}
          stroke="#EEEEEE"
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
        />
        {/* Active Arc */}
        <Path
          d={describeArc(center, center, radius, 225, currentAngle)}
          stroke={COLORS.primary}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
        />
        {/* Max Indicator Dot */}
        <Circle cx={maxPos.x} cy={maxPos.y} r={5} fill={COLORS.primary} />

        {/* Touch Target Overlay */}
        <Path
          d={describeArc(center, center, radius, 225, 495)}
          stroke="transparent"
          strokeWidth={strokeWidth + 20}
          fill="none"
          strokeLinecap="round"
          {...panResponder.panHandlers}
        />
      </Svg>
      
      {/* Absolute Positioned Handle View for proper drop shadow */}
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          left: handlePos.x - handleRadius,
          top: handlePos.y - handleRadius,
          width: handleRadius * 2,
          height: handleRadius * 2,
          borderRadius: handleRadius,
          backgroundColor: '#FFFFFF',
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.15,
          shadowRadius: 8,
          elevation: 5,
        }}
      />

      <View style={styles.content} pointerEvents="none">
        <Text style={styles.valueText}>${value}</Text>
        <Text style={styles.maxText}>
          <Text style={{ color: COLORS.primary }}>Max </Text>${max}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  content: {
    position: 'absolute',
    top: '40%',
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  valueText: {
    ...TYPOGRAPHY.h1,
    fontSize: 48,
    fontWeight: '800',
  },
  maxText: {
    ...TYPOGRAPHY.bodySmall,
    fontSize: 16,
    marginTop: -5,
  },
});

export default CircularSlider;
