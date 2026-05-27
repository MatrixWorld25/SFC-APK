import React from 'react';
import {
  Dimensions,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';

import { RootStackParamList } from '../../../navigation/types';

const { width, height } = Dimensions.get('window');

const RED = '#CC0000';
const DARK = '#101010';
const SOFT_YELLOW = '#FFF7D6';
const PALE_YELLOW = '#FFFDF0';
const BORDER = '#EFE5C2';

const ICONS = {
  check: '\u2713',
  crown: '\u{1F451}',
  calendar: '\u25A3',
  tag: '\u25C7',
  bell: '\u{1F514}',
  heart: '\u2661',
  document: '\u25A4',
  clock: '\u25F7',
  headset: '\u260E',
  bag: '\u{1F6CD}\uFE0F',
  user: '\u{1F464}',
  gift: '\u{1F381}',
  home: '\u2302',
  grid: '\u25A6',
  right: '\u203A',
};

type Props = NativeStackScreenProps<RootStackParamList, 'MembershipSuccess'>;
type PlanId = RootStackParamList['MembershipSuccess']['planId'];

const planNames: Record<PlanId, string> = {
  basic: 'Basic',
  silver: 'Silver',
  gold: 'Gold',
  platinum: 'Platinum',
};

const nextSteps = [
  {
    icon: ICONS.tag,
    title: 'Explore Member Pricing',
    text: 'Browse products to see member pricing on eligible items.',
  },
  {
    icon: ICONS.bell,
    title: 'Stay Updated',
    text: "We'll notify you when ordering becomes available.",
  },
  {
    icon: ICONS.heart,
    title: 'Save Your Favorites',
    text: 'Save products you love and access them anytime.',
  },
  {
    icon: ICONS.document,
    title: 'Manage Your Plan',
    text: 'View benefits, billing details and manage your membership.',
  },
];

const benefits = [
  ['Member Pricing Access', 'Special pricing on eligible products', ICONS.tag],
  ['Early Access', 'Priority access when ordering launches', ICONS.clock],
  ['Product Insights', 'Detailed information on sourcing and freshness', ICONS.document],
  ['Saved Preferences', 'Save favorites and preferences for faster browsing', ICONS.heart],
  ['Priority Support', 'Faster assistance for member queries', ICONS.headset],
];

const actions = [
  ['Browse Products', ICONS.bag],
  ['View My Plan', ICONS.crown],
  ['Update Profile', ICONS.user],
  ['Contact Support', ICONS.headset],
];

const MembershipSuccessScreen = ({ navigation, route }: Props) => {
  const planName = planNames[route.params.planId];

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor="#FFFFFF" barStyle="dark-content" />
      <View style={styles.page}>
        <View style={styles.heroRow}>
          <View style={styles.welcomeCopy}>
            <View style={styles.successCircle}>
              <Text style={styles.successCheck}>{ICONS.check}</Text>
            </View>
            <Text style={styles.heroTitle}>
              Welcome to FoodClub{'\n'}as a Member!
            </Text>
            <Text style={styles.heroText}>
              Thank you for joining. You are now part of FoodClub and can enjoy
              member benefits.
            </Text>
          </View>

          <View style={styles.memberCard}>
            <Text style={styles.cardBrand}>FoodClub</Text>
            <Text style={styles.cardMember}>MEMBER</Text>
            <View style={styles.cardDetailsRow}>
              <View>
                <Text style={styles.cardLabel} numberOfLines={1}>
                  Member ID
                </Text>
                <Text style={styles.cardValue} numberOfLines={1}>
                  FCM12345678
                </Text>
              </View>
              <View style={styles.cardDivider} />
              <View style={styles.cardDateCol}>
                <Text style={styles.cardLabel} numberOfLines={1}>
                  Member Since
                </Text>
                <Text style={styles.cardValue} numberOfLines={1}>
                  25 May 2025
                </Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.paymentCard}>
          <View style={styles.paymentIconWrap}>
            <Text style={styles.paymentIcon}>{ICONS.crown}</Text>
          </View>
          <View style={styles.paymentCopy}>
            <Text style={styles.paymentTitle} numberOfLines={1}>
              Payment Successful!
            </Text>
            <Text style={styles.paymentText}>
              Your {planName} membership is active and all member benefits are
              unlocked.
            </Text>
          </View>
          <View style={styles.billingBox}>
            <Text style={styles.billingLabel} numberOfLines={1}>
              Next Billing Date
            </Text>
            <Text style={styles.billingDate}>
              {ICONS.calendar} 25 May 2026
            </Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>What's Next?</Text>
        <View style={styles.nextRow}>
          {nextSteps.map((step, index) => (
            <View key={step.title} style={styles.nextCard}>
              <Text style={styles.stepBadge}>{index + 1}</Text>
              <View style={styles.nextIconWrap}>
                <Text style={styles.nextIcon}>{step.icon}</Text>
              </View>
              <Text style={styles.nextTitle} numberOfLines={2}>
                {step.title}
              </Text>
              <Text style={styles.nextText} numberOfLines={3}>
                {step.text}
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.benefitsCard}>
          <Text style={styles.benefitsHeading}>Your Membership Benefits</Text>
          <View style={styles.benefitsRow}>
            {benefits.map(([title, text, icon]) => (
              <View key={title} style={styles.benefitItem}>
                <Text style={styles.benefitIcon}>{icon}</Text>
                <Text style={styles.benefitTitle} numberOfLines={2}>
                  {title}
                </Text>
                <Text style={styles.benefitText} numberOfLines={3}>
                  {text}
                </Text>
              </View>
            ))}
          </View>
          <View style={styles.noteBox}>
            <Text style={styles.noteIcon}>i</Text>
            <Text style={styles.noteText}>
              Benefits may vary by plan and product availability. Ordering
              features will be introduced in future app updates.
            </Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionRow}>
          {actions.map(([label, icon]) => (
            <TouchableOpacity
              key={label}
              activeOpacity={0.8}
              style={styles.actionButton}
            >
              <Text style={styles.actionIcon}>{icon}</Text>
              <Text style={styles.actionText} numberOfLines={1}>
                {label}
              </Text>
              <Text style={styles.actionArrow}>{ICONS.right}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.footerCta}>
          <View style={styles.giftCircle}>
            <Text style={styles.giftIcon}>{ICONS.gift}</Text>
          </View>
          <View style={styles.footerCopy}>
            <Text style={styles.footerTitle} numberOfLines={1}>
              Thanks for being early!
            </Text>
            <Text style={styles.footerText} numberOfLines={2}>
              As we grow, you'll get first access to new products, offers and
              features.
            </Text>
          </View>
          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.exploreButton}
            onPress={() => navigation.navigate('Home')}
          >
            <Text style={styles.exploreText} numberOfLines={2}>
              Explore Products
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.bottomTabs}>
        <View style={styles.bottomTab}>
          <Text style={styles.tabIcon}>{ICONS.home}</Text>
          <Text style={styles.tabText}>Home</Text>
        </View>
        <View style={styles.bottomTab}>
          <Text style={styles.tabIcon}>{ICONS.grid}</Text>
          <Text style={styles.tabText}>Products</Text>
        </View>
        <View style={styles.bottomTab}>
          <Text style={[styles.tabIcon, styles.tabActive]}>{ICONS.crown}</Text>
          <Text style={[styles.tabText, styles.tabActive]}>Membership</Text>
        </View>
        <View style={styles.bottomTab}>
          <Text style={styles.tabIcon}>{ICONS.bell}</Text>
          <Text style={styles.tabText}>Updates</Text>
        </View>
        <View style={styles.bottomTab}>
          <Text style={styles.tabIcon}>{ICONS.user}</Text>
          <Text style={styles.tabText}>Account</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  page: {
    flex: 1,
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 60,
  },
  heroRow: {
    height: Math.max(104, Math.min(130, height * 0.155)),
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  welcomeCopy: {
    flex: 1,
  },
  successCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: RED,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 52,
    marginBottom: 4,
  },
  successCheck: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: '900',
  },
  heroTitle: {
    color: DARK,
    fontSize: 20,
    lineHeight: 23,
    fontWeight: '900',
  },
  heroText: {
    color: '#333333',
    fontSize: 11,
    lineHeight: 15,
    fontWeight: '600',
    marginTop: 6,
  },
  memberCard: {
    width: width * 0.4,
    height: 104,
    borderRadius: 12,
    backgroundColor: RED,
    padding: 12,
    justifyContent: 'center',
  },
  cardBrand: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '900',
  },
  cardMember: {
    color: SOFT_YELLOW,
    fontSize: 16,
    fontWeight: '900',
    marginTop: 8,
  },
  cardDetailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 13,
  },
  cardDateCol: {
    flex: 1,
  },
  cardLabel: {
    color: '#FFE8B3',
    fontSize: 7,
    fontWeight: '700',
  },
  cardValue: {
    color: '#FFFFFF',
    fontSize: 8,
    fontWeight: '900',
    marginTop: 2,
  },
  cardDivider: {
    width: 1,
    height: 26,
    backgroundColor: '#FFE8B3',
    marginHorizontal: 8,
  },
  paymentCard: {
    height: 70,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    marginTop: 8,
  },
  paymentIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: SOFT_YELLOW,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  paymentIcon: {
    color: RED,
    fontSize: 25,
  },
  paymentCopy: {
    flex: 1,
    paddingRight: 8,
  },
  paymentTitle: {
    color: RED,
    fontSize: 14,
    fontWeight: '900',
  },
  paymentText: {
    color: DARK,
    fontSize: 10,
    lineHeight: 13,
    fontWeight: '700',
    marginTop: 4,
  },
  billingBox: {
    width: width * 0.24,
    borderRadius: 9,
    backgroundColor: PALE_YELLOW,
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  billingLabel: {
    color: RED,
    fontSize: 8,
    fontWeight: '900',
  },
  billingDate: {
    color: RED,
    fontSize: 10,
    fontWeight: '900',
    marginTop: 6,
  },
  sectionTitle: {
    color: DARK,
    fontSize: 15,
    fontWeight: '900',
    marginTop: 10,
    marginBottom: 6,
  },
  nextRow: {
    height: 112,
    flexDirection: 'row',
    gap: 5,
  },
  nextCard: {
    flex: 1,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    paddingHorizontal: 4,
    paddingTop: 10,
  },
  stepBadge: {
    position: 'absolute',
    top: 7,
    left: 7,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: RED,
    color: '#FFFFFF',
    fontSize: 10,
    lineHeight: 18,
    fontWeight: '900',
    textAlign: 'center',
    overflow: 'hidden',
  },
  nextIconWrap: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: SOFT_YELLOW,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  nextIcon: {
    color: RED,
    fontSize: 18,
  },
  nextTitle: {
    color: DARK,
    fontSize: 8,
    lineHeight: 9,
    fontWeight: '900',
    textAlign: 'center',
    marginTop: 7,
  },
  nextText: {
    color: '#333333',
    fontSize: 7,
    lineHeight: 8.5,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 5,
  },
  benefitsCard: {
    height: 156,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: '#FFFFFF',
    padding: 9,
    marginTop: 8,
  },
  benefitsHeading: {
    color: RED,
    fontSize: 14,
    fontWeight: '900',
  },
  benefitsRow: {
    flexDirection: 'row',
    marginTop: 9,
  },
  benefitItem: {
    flex: 1,
    alignItems: 'center',
    borderRightWidth: 1,
    borderRightColor: BORDER,
    paddingHorizontal: 3,
  },
  benefitIcon: {
    color: RED,
    fontSize: 21,
  },
  benefitTitle: {
    color: DARK,
    fontSize: 7.5,
    lineHeight: 8.5,
    fontWeight: '900',
    textAlign: 'center',
    marginTop: 6,
  },
  benefitText: {
    color: '#333333',
    fontSize: 6.5,
    lineHeight: 8,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 4,
  },
  noteBox: {
    height: 34,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: PALE_YELLOW,
    paddingHorizontal: 10,
    marginTop: 9,
  },
  noteIcon: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: RED,
    color: RED,
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '900',
    textAlign: 'center',
    marginRight: 10,
  },
  noteText: {
    flex: 1,
    color: DARK,
    fontSize: 8,
    lineHeight: 10,
    fontWeight: '700',
  },
  actionRow: {
    height: 42,
    flexDirection: 'row',
    gap: 5,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 9,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 5,
  },
  actionIcon: {
    color: RED,
    fontSize: 13,
    marginRight: 3,
  },
  actionText: {
    flex: 1,
    color: DARK,
    fontSize: 7.5,
    fontWeight: '900',
  },
  actionArrow: {
    color: RED,
    fontSize: 14,
    fontWeight: '900',
  },
  footerCta: {
    height: 72,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    backgroundColor: SOFT_YELLOW,
    paddingHorizontal: 12,
    marginTop: 9,
  },
  giftCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  giftIcon: {
    color: RED,
    fontSize: 22,
  },
  footerCopy: {
    flex: 1,
  },
  footerTitle: {
    color: DARK,
    fontSize: 12,
    fontWeight: '900',
  },
  footerText: {
    color: DARK,
    fontSize: 8.5,
    lineHeight: 10.5,
    fontWeight: '600',
    marginTop: 4,
  },
  exploreButton: {
    width: width * 0.22,
    height: 38,
    borderRadius: 9,
    backgroundColor: RED,
    alignItems: 'center',
    justifyContent: 'center',
  },
  exploreText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '900',
    textAlign: 'center',
  },
  bottomTabs: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 58,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderTopColor: '#EFEFEF',
    backgroundColor: '#FFFFFF',
    paddingBottom: 4,
  },
  bottomTab: {
    width: width / 5,
    alignItems: 'center',
  },
  tabIcon: {
    color: '#444444',
    fontSize: 20,
  },
  tabText: {
    color: '#444444',
    fontSize: 9,
    fontWeight: '700',
    marginTop: 2,
  },
  tabActive: {
    color: RED,
  },
});

export default MembershipSuccessScreen;
