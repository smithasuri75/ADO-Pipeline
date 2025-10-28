# GreenKart - Test Plan

## Application Overview

GreenKart is an e-commerce application for purchasing vegetables, fruits, and dry fruits. The application provides functionality for searching products, managing cart quantities, and completing purchases.

## Key Features
- Product catalog with images and prices
- Search functionality
- Cart management with quantity controls
- Price calculation
- Navigation to deals and other sections
- Order processing (to be tested)

## Test Scenarios

### 1. Product Catalog Functionality

#### 1.1 Product Display
**Description**: Verify all products are displayed correctly with images, names, and prices
**Priority**: High
**Steps**:
1. Navigate to homepage
2. Verify product cards display:
   - Product image
   - Product name
   - Price per unit
   - Quantity controls
   - "ADD TO CART" button
**Expected Results**:
- All products should be visible
- Images should load properly
- Prices should be displayed in ₹ format
- Product names should be clearly readable

#### 1.2 Product Categories
**Description**: Verify different product categories are present
**Priority**: Medium
**Steps**:
1. Scan through product listing
2. Identify different categories:
   - Vegetables (e.g., Brocolli, Cauliflower)
   - Fruits (e.g., Apple, Banana)
   - Dry Fruits (e.g., Almonds, Cashews)
**Expected Results**:
- Products should be properly categorized
- Unit weights should be correctly displayed (1 Kg or 1/4 Kg)

### 2. Search Functionality

#### 2.1 Basic Search
**Description**: Verify search functionality works for exact matches
**Priority**: High
**Steps**:
1. Click search box
2. Enter a product name (e.g., "Tomato")
**Expected Results**:
- Matching products should be displayed
- Non-matching products should be hidden

#### 2.2 Partial Search
**Description**: Test search with partial product names
**Priority**: Medium
**Steps**:
1. Enter partial product name (e.g., "Bro" for Brocolli)
**Expected Results**:
- Products with matching substring should be shown

#### 2.3 Search Edge Cases
**Description**: Test search behavior with special cases
**Priority**: Medium
**Steps**:
1. Test with:
   - Empty search
   - Special characters
   - Numeric input
   - Case variations
**Expected Results**:
- Search should handle all cases gracefully
- No errors should be displayed

#### 2.4 Combined Search Scenarios
**Description**: Test search functionality with multiple words and complex queries
**Priority**: Medium
**Steps**:
1. Search using weight specifications:
   - Enter "1 Kg" to find all 1 Kg products
   - Enter "1/4 Kg" to find all 1/4 Kg products
2. Search using price values:
   - Enter "₹ 120" to find specific priced items
   - Enter price ranges if supported
3. Test combined search criteria:
   - Weight + product type
   - Price + category
**Expected Results**:
- All products matching weight specification should be displayed
- Products matching price criteria should be shown
- Combined search should return accurate results
- Search should handle complex queries without errors

#### 2.5 Category-Based Search
**Description**: Test search functionality across different product categories
**Priority**: Medium
**Steps**:
1. Test vegetable searches:
   - Search for common vegetables (Potato, Onion)
   - Test seasonal vegetables
   - Verify pricing and weights
2. Test fruit searches:
   - Search for common fruits (Apple, Mango)
   - Test berries category
   - Verify pricing and weights
3. Test dry fruits searches:
   - Search for nuts (Cashew, Almond)
   - Test mixed dry fruits
   - Verify weight variations (1/4 Kg)
**Expected Results**:
- Category-specific products should display correctly
- Weight specifications should be accurate
- Prices should be displayed properly
- Mixed category results should work
- Product categorization should be consistent

### 3. Cart Management

#### 3.1 Add to Cart
**Description**: Verify adding products to cart
**Priority**: High
**Steps**:
1. Click "ADD TO CART" for a product
2. Verify cart counter updates
3. Check cart total price updates
**Expected Results**:
- Item count should increase
- Total price should reflect added item
- "ADD TO CART" button should update if designed to

#### 3.2 Quantity Control
**Description**: Test quantity adjustment functionality
**Priority**: High
**Steps**:
1. Use "+" button to increase quantity
2. Use "-" button to decrease quantity
3. Add product with modified quantity
**Expected Results**:
- Quantity should update correctly
- Cart should reflect correct quantity and price
- Minimum quantity should be 1

#### 3.3 Multiple Products
**Description**: Test cart with multiple products
**Priority**: High
**Steps**:
1. Add different products to cart
2. Modify quantities of different products
**Expected Results**:
- Cart should maintain correct total items
- Total price should be accurate sum
- All items should be tracked separately

### 4. Navigation and Links

#### 4.1 Top Deals
**Description**: Verify Top Deals navigation
**Priority**: Medium
**Steps**:
1. Click "Top Deals" link
**Expected Results**:
- Should navigate to deals page
- Deals should be displayed if available

#### 4.2 Flight Booking
**Description**: Test Flight Booking link
**Priority**: Low
**Steps**:
1. Click "Flight Booking" link
**Expected Results**:
- Should navigate to flight booking page
- Page should load successfully

#### 4.3 Limited Offer
**Description**: Test special offer link
**Priority**: Low
**Steps**:
1. Click "Limited offer" link
**Expected Results**:
- Should navigate to offer details
- Offer content should be accessible

### 5. Cart Processing

#### 5.1 Cart Review
**Description**: Verify cart review functionality
**Priority**: High
**Steps**:
1. Add items to cart
2. Click cart icon
**Expected Results**:
- Should show cart details
- All added items should be listed
- Quantities should be correct
- Total price should be accurate

#### 5.2 Cart Modification
**Description**: Test cart item modification
**Priority**: High
**Steps**:
1. Access cart with items
2. Modify quantities if possible
3. Remove items if supported
**Expected Results**:
- Changes should be reflected immediately
- Totals should update accurately

### 6. Performance Testing

#### 6.1 Page Load
**Description**: Verify page load performance
**Priority**: Medium
**Steps**:
1. Load homepage
2. Navigate between sections
**Expected Results**:
- Page should load within acceptable time
- Images should load properly
- No broken links or images

#### 6.2 Search Response
**Description**: Test search response time
**Priority**: Medium
**Steps**:
1. Enter search terms quickly
2. Clear search
**Expected Results**:
- Search results should update without significant delay
- UI should remain responsive

## Test Environment Requirements

### Browsers to Test
- Chrome (Primary)
- Firefox
- Safari
- Edge

### Devices/Resolutions
- Desktop (1920x1080)
- Laptop (1366x768)
- Tablet (768x1024)
- Mobile (375x667)

## Risk Areas

1. **Payment Processing**
   - Integration with payment gateway
   - Transaction security
   - Order confirmation

2. **Data Accuracy**
   - Price calculations
   - Quantity updates
   - Cart totals

3. **Performance**
   - Image loading
   - Search response time
   - Cart updates

## Success Criteria

1. All high-priority test cases pass
2. No critical bugs in core functionality
3. Cart calculations are 100% accurate
4. Search returns relevant results
5. Navigation works across all tested browsers