export type RootStackParamList = {
  Login: undefined;
  Home: undefined;
  Profile: undefined;
  ProductDetail: {
    productId:
      | 'fresh-chicken'
      | 'soya-chunks'
      | 'paneer'
      | 'processed-chicken'
      | 'fish';
  };
  Subscription: undefined;
  MembershipCheckout: {
    planId: 'basic' | 'silver' | 'gold' | 'platinum';
  };
  MembershipSuccess: {
    planId: 'basic' | 'silver' | 'gold' | 'platinum';
  };
  AdminDashboard: undefined;
};
