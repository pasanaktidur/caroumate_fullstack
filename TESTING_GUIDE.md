# Credit System Testing Guide

## Prerequisites
- Clear browser localStorage sebelum testing
- Pastikan API key sudah configured di settings
- Pastikan Clerk authentication berfungsi

## Test Scenarios

### 1. New User Welcome Credits
**Objective:** Verify new users mendapat 100 credits

**Steps:**
1. Login dengan akun baru
2. Check Header - should show "100" credits
3. Open browser DevTools → Application → Local Storage
4. Find key `caroumate-credits_<user_id>`
5. Verify `balance: 100`

**Expected Result:** ✅ New user has 100 credits

---

### 2. Generate Carousel (5 credits)
**Objective:** Test carousel generation deducts correct credits

**Steps:**
1. Starting balance: 100 credits
2. Fill topic: "5 tips for productivity"
3. Click "Create Carousel!"
4. Wait for generation to complete

**Expected Result:** 
- ✅ Balance should be 95 credits
- ✅ Transaction recorded in localStorage
- ✅ Carousel created successfully

**If Failed:**
- ✅ Credits should be refunded (back to 100)
- ✅ Error message displayed

---

### 3. Generate Image for Slide (3 credits)
**Objective:** Test single image generation

**Steps:**
1. Open an existing carousel
2. Select a slide
3. Click "Image" button to generate image
4. Wait for completion

**Expected Result:**
- ✅ Balance decreased by 3 credits
- ✅ Image appears on slide
- ✅ Transaction recorded

---

### 4. Generate All Images (2 credits per slide)
**Objective:** Test bulk image generation with discount

**Steps:**
1. Create carousel with 5 slides
2. Click "Generate All Images"
3. Wait for all images to generate

**Expected Result:**
- ✅ Balance decreased by 10 credits (5 slides × 2)
- ✅ All slides have images
- ✅ Single transaction recorded

---

### 5. Insufficient Credits Flow
**Objective:** Test insufficient credits modal

**Steps:**
1. Manually set credits to 2 (via DevTools localStorage)
2. Try to generate carousel (costs 5 credits)

**Expected Result:**
- ✅ InsufficientCreditsModal appears
- ✅ Shows: Required: 5, Current: 2, Needed: +3
- ✅ Operation: "Generate Carousel"
- ✅ Two buttons: Cancel and Top Up Credits

---

### 6. Credit Top-Up Flow
**Objective:** Test credit purchase modal

**Steps:**
1. Click on credit display in Header
2. CreditTopUpModal should open
3. Select a package (e.g., 250 credits for $20)
4. Click "Purchase"

**Expected Result:**
- ✅ Modal shows all packages
- ✅ Popular badge on middle package
- ✅ Bonus credits shown clearly
- ✅ On purchase: credits added immediately
- ✅ Alert: "Successfully purchased 300 credits!"
- ✅ Modal closes
- ✅ Balance updates in Header

**Note:** Currently adds credits directly without payment. Payment gateway integration needed.

---

### 7. Refund on Failed Operation
**Objective:** Test automatic refund

**Steps:**
1. Note current balance
2. Remove API key in settings (Settings → API Key → clear)
3. Try to generate carousel
4. Operation should fail

**Expected Result:**
- ✅ Error message displayed
- ✅ Credits automatically refunded
- ✅ Balance returns to original
- ✅ Refund transaction in history

---

### 8. Multiple Operations
**Objective:** Test credit deduction across operations

**Starting Balance:** 100 credits

**Operations:**
1. Generate Carousel: -5 → Balance: 95
2. Generate Image (slide 1): -3 → Balance: 92
3. Regenerate Headline: -2 → Balance: 90
4. Generate Caption: -1 → Balance: 89
5. Generate Thread: -2 → Balance: 87

**Verification:**
- Check localStorage for all 5 transactions
- Verify final balance is 87
- Check transaction history has correct descriptions

---

### 9. Low Credits Warning
**Objective:** Test low credit visual indicator

**Steps:**
1. Set credits to 8 (via DevTools)
2. Refresh page or trigger re-render

**Expected Result:**
- ✅ Credit display turns RED
- ✅ Warning icon (triangle) appears
- ✅ Pulsing animation active

---

### 10. Credit History
**Objective:** Verify transaction tracking

**Steps:**
1. Perform several operations
2. Open DevTools → Application → Local Storage
3. Find `caroumate-credits_<user_id>`
4. Check `history` array

**Expected Result:**
- ✅ All transactions recorded
- ✅ Each has: id, type, amount, timestamp, description, balanceAfter
- ✅ Negative amounts for deductions
- ✅ Positive amounts for top-ups/refunds
- ✅ Maximum 100 transactions stored

---

### 11. Credit Costs Verification

**Operation → Cost:**
- Generate Carousel → 5 credits ✅
- Generate Image → 3 credits ✅
- Generate Video → 10 credits ✅
- Generate All Images → 2 credits/slide ✅
- Regenerate Content → 2 credits ✅
- Generate Caption → 1 credit ✅
- Generate Thread → 2 credits ✅
- Edit Image → 4 credits ✅
- Design Suggestion → 1 credit ✅

**Test each operation and verify correct deduction.**

---

### 12. Edge Cases

#### Test A: Concurrent Operations
1. Start carousel generation (5 credits)
2. Immediately try to generate image
3. Should still check credits properly

#### Test B: Zero Credits
1. Set credits to 0
2. Try any operation
3. Should show insufficient credits modal

#### Test C: Negative Credits (shouldn't happen)
1. Manually set credits to -5
2. System should treat as 0
3. Any operation should show insufficient credits

#### Test D: Large Numbers
1. Top up 1000+ credits
2. Perform operations
3. Math should work correctly

---

## Manual Testing Checklist

### UI/UX
- [ ] CreditDisplay visible in Header
- [ ] Low credits warning at < 10 credits
- [ ] InsufficientCreditsModal styled correctly
- [ ] CreditTopUpModal responsive on mobile
- [ ] All modals close properly
- [ ] Loading states work correctly

### Functionality
- [ ] Credits initialize on new user (100)
- [ ] All operations deduct correct amounts
- [ ] Refunds work on failures
- [ ] Top-up adds credits correctly
- [ ] Credit balance updates in real-time
- [ ] LocalStorage persistence works

### Translations
- [ ] English translations display correctly
- [ ] Indonesian translations display correctly
- [ ] Switch language updates credit UI

### Error Handling
- [ ] API errors trigger refunds
- [ ] Network errors trigger refunds
- [ ] Invalid operations don't deduct credits
- [ ] Error messages clear and helpful

---

## Automated Test Ideas (Future)

```javascript
describe('Credit System', () => {
  test('New user gets 100 welcome credits', () => {
    // Test implementation
  });

  test('Generate carousel deducts 5 credits', () => {
    // Test implementation
  });

  test('Failed operation refunds credits', () => {
    // Test implementation
  });

  test('Insufficient credits shows modal', () => {
    // Test implementation
  });

  // ... more tests
});
```

---

## Performance Testing

1. **Load Test:** Create 100 transactions, verify localStorage performance
2. **Memory Test:** Check for memory leaks with repeated operations
3. **UI Responsiveness:** Credit updates should be instantaneous

---

## Security Considerations

⚠️ **Current Implementation:**
- Credits stored in localStorage (client-side)
- Easy to manipulate via DevTools
- No server-side validation

⚠️ **For Production:**
- Move credit management to backend (Supabase)
- Server-side validation for all operations
- Rate limiting to prevent abuse
- Audit logs for all transactions

---

## Known Issues & Limitations

1. **No Payment Gateway:** Currently just adds credits without payment
2. **Client-Side Only:** Credits can be manipulated in localStorage
3. **No Credit History UI:** Transaction history only viewable in DevTools
4. **No Admin Panel:** Can't manually adjust user credits
5. **No Analytics:** Can't track credit usage patterns

---

## Next Steps After Testing

1. Fix any bugs found during testing
2. Add payment gateway integration (Stripe/PayPal)
3. Migrate to server-side credit management
4. Build credit history/analytics UI
5. Add admin tools for credit management
6. Implement proper security measures
