import React from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';

import { RootStackParamList } from '../../../navigation/types';

const RED = '#CC0000';
const DARK = '#101010';
const MUTED = '#5B5B5B';
const PAGE_YELLOW = '#FFF0AD';
const SOFT_YELLOW = '#FFF7D6';
const BORDER = '#F1DFA0';
const PALE_BACKGROUND = '#FFFDF0';

const ICONS = {
  back: '\u2039',
  user: '\u{1F464}',
  home: '\u2302',
  products: '\u25A6',
  crown: '\u{1F451}',
  account: '\u25A3',
  support: '\u260E',
  info: 'i',
  legal: '\u25A4',
  disclaimer: '!',
  settings: '\u2699',
  share: '\u22EF',
  right: '\u203A',
  edit: '\u270E',
  card: '\u25AD',
  shield: '\u{1F6E1}\uFE0F',
  bell: '\u{1F514}',
  lock: '\u{1F512}',
  trash: '\u232B',
};

type Props = NativeStackScreenProps<RootStackParamList, 'Profile'>;

type MenuItem = {
  label: string;
  icon?: string;
  onPress?: () => void;
};

type MenuSection = {
  title: string;
  icon: string;
  onPress?: () => void;
  items?: MenuItem[];
};

const ProfileScreen = ({ navigation }: Props) => {
  const sections: MenuSection[] = [
    {
      title: 'Home',
      icon: ICONS.home,
      onPress: () => navigation.navigate('Home'),
    },
    {
      title: 'Products',
      icon: ICONS.products,
    },
    {
      title: 'Membership',
      icon: ICONS.crown,
      onPress: () => navigation.navigate('Subscription'),
    },
    {
      title: 'My Account',
      icon: ICONS.account,
      items: [
        { label: 'Edit Profile', icon: ICONS.edit },
        { label: 'Membership Status', icon: ICONS.crown },
        { label: 'Payment History', icon: ICONS.card },
      ],
    },
    {
      title: 'Support / Help',
      icon: ICONS.support,
      items: [
        { label: 'FAQs', icon: ICONS.info },
        { label: 'Report an Issue', icon: ICONS.support },
      ],
    },
    {
      title: 'About Us',
      icon: ICONS.info,
    },
    {
      title: 'Legal & Policies',
      icon: ICONS.legal,
      items: [
        { label: 'Terms & Conditions', icon: ICONS.legal },
        { label: 'Privacy Policy', icon: ICONS.shield },
        { label: 'Refund Policy', icon: ICONS.card },
        { label: 'Membership Policy', icon: ICONS.crown },
        { label: 'Account Deletion Policy', icon: ICONS.trash },
      ],
    },
    {
      title: 'Disclaimer',
      icon: ICONS.disclaimer,
    },
    {
      title: 'Share APK',
      icon: ICONS.share,
    },
    {
      title: 'Settings',
      icon: ICONS.settings,
      items: [
        { label: 'Privacy & Security', icon: ICONS.shield },
        { label: 'Change Password', icon: ICONS.lock },
        { label: 'Delete Account', icon: ICONS.trash },
        { label: 'Notification', icon: ICONS.bell },
        { label: 'Membership Updates', icon: ICONS.crown },
        { label: 'Renewal Reminders', icon: ICONS.bell },
        { label: 'Push Notifications', icon: ICONS.bell },
      ],
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor={PAGE_YELLOW} barStyle="dark-content" />

      <View style={styles.header}>
        <TouchableOpacity
          activeOpacity={0.75}
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backIcon}>{ICONS.back}</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarIcon}>{ICONS.user}</Text>
          </View>
          <View style={styles.profileTextCol}>
            <Text style={styles.profileName}>FoodClub User</Text>
            <Text style={styles.profilePhone}>Member account and app settings</Text>
          </View>
          <TouchableOpacity activeOpacity={0.8} style={styles.editButton}>
            <Text style={styles.editText}>Edit</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.menuCard}>
          {sections.map(section => (
            <View key={section.title} style={styles.sectionBlock}>
              <TouchableOpacity
                activeOpacity={0.78}
                style={styles.sectionRow}
                onPress={section.onPress}
              >
                <View style={styles.sectionIconCircle}>
                  <Text style={styles.sectionIcon}>{section.icon}</Text>
                </View>
                <Text style={styles.sectionTitle}>{section.title}</Text>
                <Text style={styles.sectionArrow}>{ICONS.right}</Text>
              </TouchableOpacity>

              {section.items?.map(item => (
                <TouchableOpacity
                  key={item.label}
                  activeOpacity={0.75}
                  style={styles.subRow}
                  onPress={item.onPress}
                >
                  <Text style={styles.subIcon}>{item.icon}</Text>
                  <Text style={styles.subText}>{item.label}</Text>
                  <Text style={styles.subArrow}>{ICONS.right}</Text>
                </TouchableOpacity>
              ))}
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: PAGE_YELLOW,
  },
  header: {
    height: 54,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: PAGE_YELLOW,
    paddingHorizontal: 14,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  backIcon: {
    color: DARK,
    fontSize: 34,
    lineHeight: 34,
  },
  headerTitle: {
    flex: 1,
    color: DARK,
    fontSize: 20,
    fontWeight: '900',
    textAlign: 'center',
  },
  headerSpacer: {
    width: 40,
  },
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    padding: 14,
    paddingBottom: 28,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: SOFT_YELLOW,
    padding: 14,
    marginBottom: 12,
  },
  avatar: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: RED,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarIcon: {
    color: '#FFFFFF',
    fontSize: 27,
  },
  profileTextCol: {
    flex: 1,
  },
  profileName: {
    color: DARK,
    fontSize: 18,
    fontWeight: '900',
  },
  profilePhone: {
    color: MUTED,
    fontSize: 12,
    fontWeight: '700',
    marginTop: 4,
  },
  editButton: {
    borderRadius: 10,
    backgroundColor: RED,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  editText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '900',
  },
  menuCard: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
  },
  sectionBlock: {
    borderBottomWidth: 1,
    borderBottomColor: '#F5EAC8',
  },
  sectionRow: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    backgroundColor: '#FFFFFF',
  },
  sectionIconCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: SOFT_YELLOW,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  sectionIcon: {
    color: RED,
    fontSize: 18,
    fontWeight: '900',
  },
  sectionTitle: {
    flex: 1,
    color: DARK,
    fontSize: 15,
    fontWeight: '900',
  },
  sectionArrow: {
    color: RED,
    fontSize: 22,
    fontWeight: '900',
  },
  subRow: {
    minHeight: 40,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: PALE_BACKGROUND,
    paddingLeft: 56,
    paddingRight: 12,
  },
  subIcon: {
    width: 24,
    color: RED,
    fontSize: 14,
    fontWeight: '900',
  },
  subText: {
    flex: 1,
    color: '#333333',
    fontSize: 13,
    fontWeight: '700',
  },
  subArrow: {
    color: MUTED,
    fontSize: 18,
    fontWeight: '900',
  },
});

export default ProfileScreen;
