# 🧪 Test Phobia Assessment Payment

## 🎯 Quick Test (3 Minutes)

### Test the Payment Flow:

1. **Open**: http://localhost:8081/
2. **Navigate**: Dashboard → VR Therapy → Phobia Assessment
3. **Complete Steps**:
   - Step 1: Select any phobia type (e.g., "Heights")
   - Step 2: Fill severity and triggers
   - Step 3: Complete impact assessment
4. **Click**: "💳 Continue to Assessment"
5. **Payment Dialog Opens**: Should show $299.99
6. **Complete Payment**: Use wallet or add money
7. **Verify**: Auto-proceeds to next step

---

## ✅ Expected Behavior

### Step 3 Completion:
- Button shows: "💳 Continue to Assessment"
- Clicking opens payment dialog

### Payment Dialog:
- Amount: $299.99
- Description: "Phobia Assessment & VR Therapy Plan"
- Payment options available
- Can cancel and return

### After Payment:
- Success toast appears
- Button text changes
- Auto-proceeds to:
  - Heights → Video Exposure Assessment
  - Others → Complete Assessment

---

## 🧪 Test Scenarios

### Scenario 1: Heights Phobia
```
1. Select "Heights" phobia
2. Complete Steps 1-3
3. Click "Continue to Assessment"
4. Pay $299.99
5. Should proceed to Video Exposure (Step 4)
6. Watch video
7. Complete assessment
```

### Scenario 2: Other Phobia
```
1. Select "Spiders" phobia
2. Complete Steps 1-3
3. Click "Continue to Assessment"
4. Pay $299.99
5. Should generate therapy plan immediately
6. Assessment complete
```

### Scenario 3: Cancel Payment
```
1. Complete Steps 1-3
2. Click "Continue to Assessment"
3. Payment dialog opens
4. Click "Cancel"
5. Should stay on Step 3
6. Can try again
```

---

## ✅ Success Checklist

- [ ] Payment dialog appears after Step 3
- [ ] Shows correct amount ($299.99)
- [ ] Shows correct description
- [ ] Can complete payment
- [ ] Success message appears
- [ ] Auto-proceeds after payment
- [ ] Heights goes to video
- [ ] Others complete assessment
- [ ] Can cancel payment
- [ ] Button text updates

---

**Test it now!** 🚀
