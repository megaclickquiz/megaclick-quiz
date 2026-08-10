export type ComingSoonTranslation = {
  // ========================================
  // Coming Soon Page
  // ========================================

  badge: string;

  title1: string;

  highlight: string;

  description: string;

  // ========================================
  // Email / Waitlist
  // ========================================

  emailPlaceholder: string;

  notifyButton: string;

  continueButton: string;

  surveyNo: string;

  loading: string;

  successTitle: string;

  successText: string;

  emptyEmail: string;

  invalidEmail: string;

  duplicate: string;

  error: string;

  requiredSubmissionMessage: string;

  // ========================================
  // Survey Invitation
  // ========================================

  surveyInviteTitle: string;

  surveyInviteText: string;

  surveyButton: string;

  // ========================================
  // Survey
  // ========================================

  surveyTitle: string;

  surveySubtitle: string;

  selectOption: string;

  // ========================================
  // Question 1 — User Type
  // ========================================

  userTypeQuestion: string;

  userTeacher: string;

  userStudent: string;

  userBusiness: string;

  userParent: string;

  userOther: string;

  // ========================================
  // Question 2 — Visit Reason
  // ========================================

  visitReasonQuestion: string;

  reasonEducation: string;

  reasonBusiness: string;

  /*
   * נשמר כדי לא לשבור תרגומים/קוד קיים
   * שמשתמש בו במקומות אחרים.
   */
  reasonFamily: string;

  reasonEvents: string;

  reasonMarketing: string;

  reasonCurious: string;

  reasonOther: string;

  // ========================================
  // Question 3 — Usage Frequency
  // ========================================

  usageQuestion: string;

  daily: string;

  weekly: string;

  monthly: string;

  rarely: string;

  // ========================================
  // Legacy Survey Fields
  // ========================================
  /*
   * נשארים בכוונה.
   *
   * הם כרגע לא נמצאים בסקר החדש,
   * אבל אין סיבה למחוק אותם מה-type
   * אם יש תרגומים/קוד ישן שמשתמש בהם.
   */

  recommendQuestion: string;

  yes: string;

  maybe: string;

  no: string;

  launchQuestion: string;

  launchASAP: string;

  launch1Month: string;

  launch3Months: string;

  launch6Months: string;

  launchWhenReady: string;

  // ========================================
  // Question 4 — Favorite Feature
  // ========================================

  featureQuestion: string;

  featureAI: string;

  featureQR: string;

  featureIVR: string;

  featureDocuments: string;

  featureManual: string;

  // ========================================
  // Question 5 — Expected Price
  // ========================================

  priceQuestion: string;

  priceHint: string;

  priceFree: string;

  price5: string;

  price10: string;

  price20: string;

  price50: string;

  price100: string;

  // ========================================
  // Question 6 — Biggest Need
  // ========================================

  needQuestion: string;

  needPlaceholder: string;

  // ========================================
  // Survey Submission
  // ========================================

  sendSurvey: string;

  surveyThanksTitle: string;

  surveyThanksText: string;

  // ========================================
  // Coming Soon Feature Cards
  // ========================================

  features: {
    title: string;
    text: string;
  }[];
};