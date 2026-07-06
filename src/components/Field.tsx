/**
 * Form fields.
 *  - <FieldLabel>   uppercase field caption.
 *  - <TextField>    52px text input (real TextInput).
 *  - <SelectField>  52px pressable row with a chevron (opens a picker).
 */
import React from 'react';
import {
  View,
  TextInput,
  Pressable,
  StyleSheet,
  ViewStyle,
  StyleProp,
  KeyboardTypeOptions,
} from 'react-native';
import { useTheme, fontFamily } from '../theme';
import { Txt } from './Text';
import { ChevronDown } from './icons';

export const FieldLabel: React.FC<{ children: string; style?: StyleProp<ViewStyle> }> = ({
  children,
}) => {
  const t = useTheme();
  return <Txt style={t.text.label}>{children}</Txt>;
};

interface TextFieldProps {
  value: string;
  onChangeText?: (v: string) => void;
  placeholder?: string;
  label?: string;
  helper?: string;
  secure?: boolean;
  keyboardType?: KeyboardTypeOptions;
  autoCapitalize?: 'none' | 'sentences' | 'words';
  right?: React.ReactNode;
  focusedByDefault?: boolean; // renders the 2px focus border style
  style?: StyleProp<ViewStyle>;
}

export const TextField: React.FC<TextFieldProps> = ({
  value,
  onChangeText,
  placeholder,
  label,
  helper,
  secure,
  keyboardType,
  autoCapitalize = 'none',
  right,
  focusedByDefault,
  style,
}) => {
  const t = useTheme();
  const [focused, setFocused] = React.useState(false);
  const isFocused = focused || focusedByDefault;

  return (
    <View style={styles.group}>
      {label ? <FieldLabel>{label}</FieldLabel> : null}
      <View
        style={[
          styles.field,
          {
            height: t.layout.fieldHeight,
            borderRadius: t.radii.input,
            backgroundColor: t.colors.surface,
            borderWidth: isFocused ? 2 : 1,
            borderColor: isFocused ? t.colors.textPrimary : t.colors.border,
            paddingHorizontal: isFocused ? 15 : 16,
          },
          style,
        ]}>
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={t.colors.textTertiary}
          secureTextEntry={secure}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={[
            styles.input,
            {
              color: t.colors.textPrimary,
              fontFamily: fontFamily.regular,
              fontSize: t.fontSize.xl,
            },
          ]}
        />
        {right}
      </View>
      {helper ? (
        <Txt style={{ fontSize: t.fontSize.smd, color: t.colors.textSecondary }}>
          {helper}
        </Txt>
      ) : null}
    </View>
  );
};

interface SelectFieldProps {
  value: string;
  label?: string;
  onPress?: () => void;
  focused?: boolean;
  note?: string;
  style?: StyleProp<ViewStyle>;
}

export const SelectField: React.FC<SelectFieldProps> = ({
  value,
  label,
  onPress,
  focused,
  note,
}) => {
  const t = useTheme();
  return (
    <View style={styles.group}>
      {label ? <FieldLabel>{label}</FieldLabel> : null}
      <Pressable
        onPress={onPress}
        style={[
          styles.field,
          styles.selectRow,
          {
            height: t.layout.fieldHeight,
            borderRadius: t.radii.input,
            backgroundColor: t.colors.surface,
            borderWidth: focused ? 2 : 1,
            borderColor: focused ? t.colors.textPrimary : t.colors.border,
            paddingHorizontal: focused ? 15 : 16,
          },
        ]}>
        <Txt style={{ fontSize: t.fontSize.xl, color: t.colors.textPrimary }}>
          {value}
        </Txt>
        <ChevronDown size={14} color={t.colors.textTertiary} />
      </Pressable>
      {note ? (
        <Txt style={{ fontSize: t.fontSize.smd, color: t.colors.accent }}>{note}</Txt>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  group: { gap: 6 },
  field: { flexDirection: 'row', alignItems: 'center' },
  selectRow: { justifyContent: 'space-between' },
  input: { flex: 1, padding: 0, height: '100%' },
});
