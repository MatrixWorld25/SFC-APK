import React, {useState} from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';

import {RootStackParamList} from '../../../navigation/types';
import styles from './Login.styles';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

const LoginScreen: React.FC<Props> = ({navigation}) => {
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [showDisclaimer, setShowDisclaimer] = useState(false);
  const [acceptedDisclaimer, setAcceptedDisclaimer] = useState(false);

  const handleContinue = () => {
    if (!name.trim() || phone.trim().length < 10) {
      Alert.alert('Missing details', 'Please enter your name and 10 digit phone number.');
      return;
    }

    setShowDisclaimer(true);
  };

  const handleAcceptDisclaimer = () => {
    if (!acceptedDisclaimer) {
      return;
    }

    setShowDisclaimer(false);
    navigation.replace('Home');
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.screen}>
      <View style={styles.brandMark}>
        <Icon name="food-drumstick" size={38} color="#D50000" />
      </View>
      <Text style={styles.title}>🐔 Chicken App</Text>
      <Text style={styles.subtitle}>
        Fresh chicken, clean cuts, and quick delivery for your kitchen.
      </Text>

      <TextInput
        value={name}
        onChangeText={setName}
        placeholder="Your name"
        placeholderTextColor="#999"
        style={styles.field}
        autoCapitalize="words"
      />
      <TextInput
        value={phone}
        onChangeText={setPhone}
        placeholder="Phone number"
        placeholderTextColor="#999"
        style={styles.field}
        keyboardType="phone-pad"
        maxLength={10}
      />

      <TouchableOpacity
        activeOpacity={0.85}
        style={styles.button}
        onPress={handleContinue}>
        <Text style={styles.buttonText}>Continue</Text>
      </TouchableOpacity>

      <Text style={styles.helper}>Use any name and a 10 digit phone number to enter.</Text>

      <Modal
        visible={showDisclaimer}
        transparent
        animationType="fade"
        onRequestClose={() => setShowDisclaimer(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.disclaimerCard}>
            <Text style={styles.disclaimerTitle}>Privacy Policy & Disclaimer</Text>
            <Text style={styles.disclaimerIntro}>
              Please read and accept before entering Chicken App.
            </Text>

            <ScrollView
              style={styles.disclaimerScroll}
              showsVerticalScrollIndicator={false}>
              <Text style={styles.disclaimerText}>
                Chicken App uses your name and phone number only to identify
                your account, personalize your app experience, manage wishlist
                preferences, membership details, product browsing, and future
                order communication.
              </Text>
              <Text style={styles.disclaimerText}>
                Product images, prices, discounts, nutrition details, quality
                notes, membership benefits, and delivery information are shown
                for app experience and may change based on availability,
                supplier updates, launch status, and service area.
              </Text>
              <Text style={styles.disclaimerText}>
                E-commerce ordering and delivery features may be introduced in
                future updates. Until then, buttons such as order, payment, and
                delivery may be demo or informational flows.
              </Text>
              <Text style={styles.disclaimerText}>
                Membership plans, savings, billing dates, and payment success
                screens shown in the app are for app membership experience.
                Final charges, taxes, and plan terms should be checked before
                any real purchase.
              </Text>
              <Text style={styles.disclaimerText}>
                By continuing, you agree to use the app responsibly and accept
                that food freshness, stock, delivery timing, and offers may vary
                by location and availability.
              </Text>
            </ScrollView>

            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.acceptRow}
              onPress={() => setAcceptedDisclaimer(current => !current)}>
              <View
                style={[
                  styles.checkbox,
                  acceptedDisclaimer && styles.checkboxActive,
                ]}>
                {acceptedDisclaimer && (
                  <Text style={styles.checkboxTick}>✓</Text>
                )}
              </View>
              <Text style={styles.acceptText}>
                I have read and accept the Privacy Policy & Disclaimer.
              </Text>
            </TouchableOpacity>

            <View style={styles.modalActions}>
              <TouchableOpacity
                activeOpacity={0.8}
                style={styles.cancelButton}
                onPress={() => setShowDisclaimer(false)}>
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={0.85}
                disabled={!acceptedDisclaimer}
                style={[
                  styles.acceptButton,
                  !acceptedDisclaimer && styles.acceptButtonDisabled,
                ]}
                onPress={handleAcceptDisclaimer}>
                <Text style={styles.acceptButtonText}>Accept & Continue</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
};

export default LoginScreen;
