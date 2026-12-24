### Authentication
## Page: Login

* URL: https://practicesoftwaretesting.com/auth/login

* User role: Guest (Unauthenticated)

* Fields:

  * Field name: Email address *

    * Required or optional: Required

    * Observed validation:

      * HTML input `type="email"`, placeholder: `Your email`

      * Submitting with an empty field highlights the input with a red border and exclamation icon and displays the alert `Email is required`

  * Field name: Password *

    * Required or optional: Required 

    * Observed validation:

      * Submitting with an empty field highlights the input with a red border and exclamation icon , and displays the alert `Password is required`

* Actions:

  * Click **Sign in with Google** button 
  
  * Type into **Email address \*** field 
  
  * Type into **Password \*** field

  * Click **Show/Hide Password** icon button (eye icon next to Password input)

  * Click **Login** submit button 

  * Click **Register your account** link 

  * Click **Forgot your Password?** link 

  * Header actions: Click **Testing Guide** button, **Bug Hunting** button, **Categories** dropdown, or **Language (EN)** dropdown (`DE`, `EL`, `EN`, `ES`, `FR`, `NL`, `TR`)

  * Floating widgets: Click **Live shop activity** toggle button (bottom-left, red icon) or **Open chat** toggle button (bottom-right, blue icon)

* Visible messages:

  * Top notification bar: `View the Documentation for this application.`

  * Testing notification bar: `Practice Black Box Testing & Bug Hunting`

  * Page heading: `Login`

  * Separator text: `or use`

  * Input placeholders: `Your email`, `Your password`

  * Validation error messages (on empty submit):
    * `Email is required` 
    * `Password is required` 
  * Helper text: `Not yet an account? Register your account`

  * Footer text: `This is a DEMO application, used for software testing training purpose.` | `v2.5 | Built 2026-12-14 | Angular 20.0.5`

* Navigation:

  * `Documentation` (top bar) -> `https://testsmith-io.github.io/practice-software-testing/#/` (new tab)

  * Logo / `Home` -> `/`

  * `Categories` dropdown -> `/category/hand-tools`, `/category/power-tools`, `/category/other`, `/category/special-tools`, `/rentals`

  * `Contact` -> `/contact`

  * `Sign in` -> `/auth/login`

  * `Register your account` -> `/auth/register`

  * `Forgot your Password?` -> `/auth/forgot-password`

  * Footer links: `Learn Test Automation` (`https://onlinecourses.testsmith.io`), `API Spector` (`https://api-spector.dev`), `GitHub` (`https://github.com/testsmith-io/practice-software-testing`), `Privacy Policy` (`/privacy`)

* Screenshot:
  * `screenshot- loginPage.png` (Default Guest view)
  * `screenshot - loginPage error.png` (Error state – empty required fields submitted)
  
  
## Page: Customer registration

* URL: https://practicesoftwaretesting.com/auth/register

* User role: Guest (Unauthenticated)

* Fields:

  * Field name: First name

    * Required or optional: Required 

    * Observed validation:

      * Submitting with an empty field sets red border and exclamation icon, and displays `First name is required`

  * Field name: Last name

    * Required or optional: Required 

    * Observed validation:

      * Submitting with an empty field displays `Last name is required` 

  * Field name: Date of Birth \*

    * Required or optional: Required

    * Observed validation:


      * Submitting with an empty field displays **both**:

        * `Please enter a valid date in YYYY-MM-DD format.`

        * `Date of Birth is required`

  * Field name: Country

    * Required or optional: Required

    * Observed validation:

      * Default disabled/hidden placeholder option: `Your country *`

      * Submitting without selecting a country  displays `Country is required`

  * Field name: Postal code

    * Required or optional: Required
    
    * Observed validation:


      * Submitting with an empty field displays `Postcode is required` 

  * Field name: House number

    * Required or optional: Required 

    * Observed validation:

      * Submitting with an empty field displays `House number is required`

  * Field name: Street

    * Required or optional: Required

    * Observed validation:


      * Submitting with an empty field displays `Street is required`

  * Field name: City

    * Required or optional: Required 

    * Observed validation:

      * Submitting with an empty field displays `City is required`

  * Field name: State

    * Required or optional: Required

    * Observed validation:

      * Submitting with an empty field  displays `State is required`

  * Field name: Phone

    * Required or optional: Required

    * Observed validation:

      * Submitting with an empty field displays `Phone is required.`

  * Field name: Email address

    * Required or optional: Required 

    * Observed validation:

      * Submitting with an empty field displays `Email is required` 

  * Field name: Password

    * Required or optional: Required 

    * Observed validation:

      * Password strength meter displays levels: `Weak`, `Moderate`, `Strong`, `Very Strong`, `Excellent`

      * Submitting with an empty field  displays **three** alerts :

        * `Password is required`

        * `Password must be minimal 6 characters long.`

        * `Password can not include invalid characters.`

* Actions:

  * Type into **First name** field 

  * Type into **Last name** field 

  * Type into **Date of Birth \*** field 

  * Select an option from **Country** dropdown 

  * Type into **Postal code** field

  * Type into **House number** field

  * Type into **Street** field

  * Type into **City** field

  * Type into **State** field

  * Type into **Phone** field

  * Type into **Email address** field

  * Type into **Password** field

  * Click **Show/Hide Password** icon button 

  * Click **Register** submit button 

  * Header actions: Click **Testing Guide** button, **Bug Hunting** button, **Categories** dropdown, or **Language (EN)** dropdown (`DE`, `EL`, `EN`, `ES`, `FR`, `NL`, `TR`)

  * Floating widgets: Click **Live shop activity** toggle button (bottom-left, red icon) or **Open chat** toggle button (bottom-right, blue icon)

* Visible messages:

  * Top notification bar: `View the Documentation for this application.`

  * Testing notification bar: `Practice Black Box Testing & Bug Hunting`

  * Page heading: `Customer registration`

  * Postcode lookup hint: `Choose your country and enter the postal code and house number. Street, city and state will be filled in automatically.`

  * Password help text:

    * `Your password must:`

    * `Be at least 8 characters long`

    * `Contain both uppercase and lowercase letters`

    * `Include at least one number`

    * `Have at least one special symbol (e.g., @, #, $, etc.)`

  * Password strength labels: `Password strength:` — `Weak`, `Moderate`, `Strong`, `Very Strong`, `Excellent`

  * Validation error messages (on empty submit):

    * `First name is required`

    * `Last name is required`

    * `Please enter a valid date in YYYY-MM-DD format.` / `Date of Birth is required`

    * `Country is required`

    * `Postcode is required`

    * `House number is required`

    * `Street is required`

    * `City is required`

    * `State is required`

    * `Phone is required.`

    * `Email is required`

    * `Password is required` / `Password must be minimal 6 characters long.` / `Password can not include invalid characters.`

  * Footer text: `This is a DEMO application, used for software testing training purpose.` | `v2.5 | Built 2026-12-14 | Angular 20.0.5`

* Navigation:

  * `Documentation` (top bar) -> `https://testsmith-io.github.io/practice-software-testing/#/` (new tab)

  * Logo / `Home` -> `/`

  * `Categories` dropdown -> `/category/hand-tools`, `/category/power-tools`, `/category/other`, `/category/special-tools`, `/rentals`

  * `Contact` -> `/contact`

  * `Sign in` -> `/auth/login`

  * Footer links: `Learn Test Automation` (`https://onlinecourses.testsmith.io`), `API Spector` (`https://api-spector.dev`), `GitHub` (`https://github.com/testsmith-io/practice-software-testing`), `Privacy Policy` (`/privacy`)

* Screenshot:

  * `screenshot practicesoftwaretesting.com auth register.png` (Default Guest view)

  * `screenshot practicesoftwaretesting.com auth register with error message.png` (Error state – empty required fields submitted)

## Page: Forgot Password

* URL: https://practicesoftwaretesting.com/auth/forgot-password

* User role: Guest (Unauthenticated)

* Fields:

  * Field name: Email address \*

    * Required or optional: Required

    * Observed validation:

      * Submitting with an empty field displays `Email is required`

* Actions:

  * Type into **Email address \*** field 

  * Click **Set New Password** submit button

  * Header actions: Click **Testing Guide** button, **Bug Hunting** button, **Categories** dropdown, or **Language (EN)** dropdown (`DE`, `EL`, `EN`, `ES`, `FR`, `NL`, `TR`)

  * Floating widgets: Click **Live shop activity** toggle button (bottom-left, red icon) or **Open chat** toggle button (bottom-right, blue icon)

* Visible messages:

  * Top notification bar: `View the Documentation for this application.`

  * Testing notification bar: `Practice Black Box Testing & Bug Hunting`

  * Page heading: `Forgot Password`

  * Validation error message (on empty submit):

    * `Email is required`

  * Footer text: `This is a DEMO application, used for software testing training purpose.` | `v2.5 | Built 2026-12-14 | Angular 20.0.5`

* Navigation:

  * `Documentation` (top bar) -> `https://testsmith-io.github.io/practice-software-testing/#/` (new tab)

  * Logo / `Home` -> `/`

  * `Categories` dropdown -> `/category/hand-tools`, `/category/power-tools`, `/category/other`, `/category/special-tools`, `/rentals`

  * `Contact` -> `/contact`

  * `Sign in` -> `/auth/login`

  * Footer links: `Learn Test Automation` (`https://onlinecourses.testsmith.io`), `API Spector` (`https://api-spector.dev`), `GitHub` (`https://github.com/testsmith-io/practice-software-testing`), `Privacy Policy` (`/privacy`)

* Screenshot:

  * `screenshot - practicesoftwaretesting.com_auth_forgot-password.png` (Default Guest view)

  * `screenshot - practicesoftwaretesting.com_auth_forgot-password with error message.png` (Error state – empty required field submitted)
  
### Product Catalog 

## Page: Home

* URL: https://practicesoftwaretesting.com/

* User role: User

* Fields:

  * Field name: Sort dropdown

    * Required or optional: Optional

    * Observed validation:

      * Options include: `Name (A - Z)`, `Name (Z - A)`, `Price (High - Low)`, `Price (Low - High)`, `CO₂ Rating (A - E)`, `CO₂ Rating (E - A)`

  * Field name: Price Range slider

    * Required or optional: Optional

    * Observed validation:

      * Dual-handle range slider displaying values from `1` to `200`

  * Field name: Search

    * Required or optional: Optional

  * Field name: Filters – By category checkboxes

    * Required or optional: Optional

    * Observed validation:

      * attributes:
        * `Hand Tools` (`Hammer`, `Hand Saw`, `Wrench`, `Screwdriver`, `Pliers`, `Chisels`, `Measures`)
        * `Power Tools` (`Grinder`, `Sander`, `Saw`, `Drill`)
        * `Other` (`Tool Belts`, `Storage Solutions`, `Workbench`, `Safety Gear`, `Fasteners`)

  * Field name: Filters – By brand checkboxes

    * Required or optional: Optional

    * Observed validation:

      * attributes: 
        *`ForgeFlex Tools`
        *`MightyCraft Hardware`

  * Field name: Sustainability – Show only eco-friendly products checkbox

    * Required or optional: Optional

* Actions:

  * Select a sorting option from the **Sort** dropdown

  * Adjust the **Price Range** slider

  * Type into the **Search** field

  * Click **X** reset button to clear the search

  * Click **Search** submit button

  * Click **Filters** toggle button

  * Toggle any **By category**, **By brand**, or **eco-friendly** filter checkbox

  * Click the **Compare** icon button on any of the 9 visible product cards

  * Click any product card to open its product detail page

  * Navigate product pages using pagination buttons: **«**,  **1**, **2**, **3**, **4**, **5**, **»**

  * Header actions: Click **Testing Guide** button, **Bug Hunting** button, **Categories** dropdown, **Jane Doe** user menu dropdown, or **Language (EN)** dropdown 

  * Floating widgets: Click **Live shop activity** toggle button (bottom-left, red icon, or **Open chat** toggle button (bottom-right, blue icon)

* Visible messages:

  * Top notification bar: `View the Documentation for this application.`

  * Testing notification bar: `Practice Black Box Testing & Bug Hunting`

  * Promo alert banner: `Enjoyed testing this app? Level up with hands-on software testing courses. Explore courses`

  * Filter/section labels: `Sort`, `Price Range`, `Search`, `Filters`, `By category:`, `By brand:`, `Sustainability:`, `Show only eco-friendly products`

  * Input placeholder: `Search`

  * Product stock status badge (visible on `Long Nose Pliers`): `Out of stock`

  * Visible products (Page 1, 9 items):
    * `Combination Pliers` (`$14.15`)
    * `Pliers` (`$12.01`)
    * `Bolt Cutters` (`$48.41`)
    * `Long Nose Pliers` (`Out of stock`, `$14.24`)
    * `Slip Joint Pliers` (`$9.17`)
    * `Claw Hammer with Shock Reduction Grip` (`$13.41`)
    * `Hammer` (`$12.58`)
    * `Claw Hammer` (`$11.48`)
    * `Thor Hammer` (`$11.14`)

  * Footer text: `LEARN & EXPLORE` | `This is a DEMO application, used for software testing training purpose. | Privacy Policy | Banner photo by Barn Images on Unsplash.` | `v2.5 | Built 2026-12-14 | Angular 20.0.5`

* Navigation:

  * `Documentation` (top bar) -> `https://testsmith-io.github.io/practice-software-testing/#/`

  * Logo / `Home` -> `/`

  * `Categories` dropdown -> `Hand Tools` (`/category/hand-tools`), `Power Tools` (`/category/power-tools`), `Other` (`/category/other`), `Special Tools` (`/category/special-tools`), `Rentals` (`/rentals`)

  * `Contact` -> `/contact`

  * `Jane Doe` user menu dropdown -> `My account` (`/account`), `My favorites` (`/account/favorites`), `My profile` (`/account/profile`), `My invoices` (`/account/invoices`), `My messages` (`/account/messages`)

  * `Explore courses` promo link -> `https://onlinecourses.testsmith.io/?utm_source=pst&utm_medium=homepage&utm_campaign=app_promo`

  * Product cards -> `/product/[product-id]` (e.g., `Combination Pliers` -> `/product/01MAF492C9PH2PM2R6V3N749TP`)

  * Footer links: `Learn Test Automation` (`https://onlinecourses.testsmith.io`), `API Spector` (`https://api-spector.dev`), `GitHub` (`https://github.com/testsmith-io/practice-software-testing`), `Privacy Policy` (`/privacy`), `Barn Images` (`https://unsplash.com/@barnimages`), `Unsplash` (`https://unsplash.com/photos/t5YUoHW6zRo`)

* Screenshot:
  * `screenshot home default.jpg` (Default Registered User view)
  
## Page: Category: Hand Tools

* URL: https://practicesoftwaretesting.com/category/hand-tools

* User role: User

* Fields:

  * Field name: Sort dropdown

    * Required or optional: Optional

      * Options include: `Name (A - Z)`, `Name (Z - A)`, `Price (High - Low)`, `Price (Low - High)`, `CO₂ Rating (A - E)`, `CO₂ Rating (E - A)`

  * Field name: Filters – By category checkboxes

    * Required or optional: Optional

      * attributes:
        * `Hand Tools` (`Hammer`, `Hand Saw`, `Wrench`, `Screwdriver`, `Pliers`, `Chisels`, `Measures`)

  * Field name: Filters – By brand checkboxes

    * Required or optional: Optional

  * Field name: Sustainability – Show only eco-friendly products checkbox

    * Required or optional: Optional

* Actions:

  * Select a sorting option from the **Sort** dropdown

  * Click **Filters** toggle button

  * Toggle any **By category**, **By brand**, or **eco-friendly** filter checkbox

  * Click the **Compare** icon button on any of the 9 visible product cards

  * Click any product card to open its product detail page

  * Navigate product pages using pagination buttons: **«**, **1**, **2**, **3**, **»**

  * Header actions: Click **Testing Guide** button, **Bug Hunting** button, **Categories** dropdown , **Jane Doe** user menu dropdown, **Shopping Cart** link, or **Language (EN)** dropdown

  * Floating widgets: Click **Live shop activity** toggle button (bottom-left, red icon) or **Open chat** toggle button (bottom-right, blue icon)

* Visible messages:

  * Top notification bar: `View the Documentation for this application.`

  * Testing notification bar: `Practice Black Box Testing & Bug Hunting`

  * Page heading: `Category: Hand Tools`

  * Filter/section labels: `Sort`, `Filters`, `By category:`, `By brand:`, `Sustainability:`, `Show only eco-friendly products`

  * Product stock status badge (visible on `Long Nose Pliers` and `Claw Hammer`): `Out of stock`

  * Visible products (Page 1, 9 items):
    * `Combination Pliers` (`$14.15`)
    * `Pliers` (`$12.01`)
    * `Bolt Cutters` (`$48.41`)
    * `Long Nose Pliers` (`Out of stock`, `$14.24`)
    * `Slip Joint Pliers` (`$9.17`)
    * `Claw Hammer with Shock Reduction Grip` (`$13.41`)
    * `Hammer` (`$12.58`)
    * `Claw Hammer` (`Out of stock`, `$11.48`)
    * `Thor Hammer` (`$11.14`)

  * Footer text: `LEARN & EXPLORE` | `This is a DEMO application, used for software testing training purpose. | Privacy Policy | Banner photo by Barn Images on Unsplash.` | `v2.5 | Built 2026-12-22 | Angular 20.0.5`

* Navigation:

  * `Documentation` (top bar) -> `https://testsmith-io.github.io/practice-software-testing/#/`

  * Logo / `Home` -> `/`

  * `Categories` dropdown -> `Hand Tools` (`/category/hand-tools`), `Power Tools` (`/category/power-tools`), `Other` (`/category/other`), `Special Tools` (`/category/special-tools`), `Rentals` (`/rentals`)

  * `Contact` -> `/contact`

  * `Jane Doe` user menu dropdown -> `My account` (`/account`), `My favorites` (`/account/favorites`), `My profile` (`/account/profile`), `My invoices` (`/account/invoices`), `My messages` (`/account/messages`)

  * Shopping Cart icon -> `/checkout`

  * Product cards -> `/product/[product-id]` (e.g., `Combination Pliers` -> `/product/01MAGV6TS

## Page: Category: Power Tools

* URL: https://practicesoftwaretesting.com/category/power-tools

* User role: User

* Fields:

  * Field name: Sort dropdown

    * Required or optional: Optional

      * Options include: `Name (A - Z)`, `Name (Z - A)`, `Price (High - Low)`, `Price (Low - High)`, `CO₂ Rating (A - E)`, `CO₂ Rating (E - A)`

  * Field name: Filters – By category checkboxes

    * Required or optional: Optional

      * attributes:
        * `Power Tools` (`Grinder`, `Sander`, `Saw`, `Drill`)

  * Field name: Filters – By brand checkboxes

    * Required or optional: Optional

  * Field name: Sustainability – Show only eco-friendly products checkbox

    * Required or optional: Optional

* Actions:

  * Select a sorting option from the **Sort** dropdown

  * Click **Filters** toggle button

  * Toggle any **By category**, **By brand**, or **eco-friendly** filter checkbox

  * Click the **Compare** icon button on any of the 8 visible product cards

  * Click any product card to open its product detail page

  * Header actions: Click **Testing Guide** button, **Bug Hunting** button, **Categories** dropdown , **Sign in** link, or **Language (EN)** dropdown
  
  * Floating widgets: Click **Live shop activity** toggle button or **Open chat** toggle button

* Visible messages:

  * Top notification bar: `View the Documentation for this application.`

  * Testing notification bar: `Practice Black Box Testing & Bug Hunting`

  * Page heading: `Category: Power Tools`

  * Filter/section labels: `Sort`, `Filters`, `By category:`, `By brand:`, `Sustainability:`, `Show only eco-friendly products`

  * Visible products (8 items total, no pagination controls):
    * `Sheet Sander` (`$58.48`)
    * `Belt Sander` (`$73.59`)
    * `Random Orbit Sander` (`$100.79`)
    * `Circular Saw` (`$80.19`)
    * `Cordless Drill 20V` (`$125.23`)
    * `Cordless Drill 24V` (`$66.54`)
    * `Cordless Drill 18V` (`$119.24`)
    * `Cordless Drill 12V` (`$46.5`)

  * Footer text: `LEARN & EXPLORE` | `This is a DEMO application, used for software testing training purpose. | Privacy Policy | Banner photo by Barn Images on Unsplash.` | `v2.5 | Built 2026-12-22 | Angular 20.0.5`

* Navigation:

  * `Documentation` (top bar) -> `https://testsmith-io.github.io/practice-software-testing/#/`

  * Logo / `Home` -> `/`

  * `Categories` dropdown -> `Hand Tools` (`/category/hand-tools`), `Power Tools` (`/category/power-tools`), `Other` (`/category/other`), `Special Tools` (`/category/special-tools`), `Rentals` (`/rentals`)

  * `Contact`  -> `/contact`

  * `Sign in` -> `/auth/login`

  * Product cards -> `/product/[product-id]` (e.g., `Sheet Sander` -> `/product/01MAGV6TW4YWXK08TW9PJSD95W`)

  * Footer links: `Learn Test Automation` (`https://onlinecourses.testsmith.io`), `API Spector` (`https://api-spector.dev`), `GitHub` (`https://github.com/testsmith-io/practice-software-testing`), `Privacy Policy` (`/privacy`), `Barn Images` (`https://unsplash.com/@barnimages`), `Unsplash` (`https://unsplash.com/photos/t5YUoHW6zRo`)

* Screenshot:
  * `screenshot power_tools.jpg`

## Page: Category: Other

* URL: https://practicesoftwaretesting.com/category/other

* User role: User

* Fields:

  * Field name: Sort dropdown

    * Required or optional: Optional

      * Options include: `Name (A - Z)`, `Name (Z - A)`, `Price (High - Low)`, `Price (Low - High)`, `CO₂ Rating (A - E)`, `CO₂ Rating (E - A)`

  * Field name: Filters – By category checkboxes

    * Required or optional: Optional

    * Observed validation:

      * attributes:
        * `Other` (`Tool Belts`, `Storage Solutions`, `Workbench`, `Safety Gear`, `Fasteners`)

  * Field name: Filters – By brand checkboxes

    * Required or optional: Optional

      * attributes: `ForgeFlex Tools`, `MightyCraft Hardware`, and 14 `qa-rmxzssgwy ...`

  * Field name: Sustainability – Show only eco-friendly products checkbox

    * Required or optional: Optional

* Actions:

  * Select a sorting option from the **Sort** dropdown

  * Click **Filters** toggle button

  * Toggle any **By category**, **By brand**, or **eco-friendly** filter checkbox

  * Click the **Compare** icon button on any of the 9 visible product cards

  * Click any product card to open its product detail page

  * Navigate product pages using pagination buttons: **«** , **1**, **2**, **»**

  * Header actions: Click **Testing Guide** button, **Bug Hunting** button, **Categories** dropdown , **Jane Doe** user menu dropdown, or **Language (EN)** dropdown

  * Floating widgets: Click **Live shop activity** toggle button or **Open chat** toggle button (bottom-right, blue icon)

* Visible messages:

  * Top notification bar: `View the Documentation for this application.`

  * Testing notification bar: `Practice Black Box Testing & Bug Hunting`

  * Page heading: `Category: Other`

  * Filter/section labels: `Sort`, `Filters`, `By category:`, `By brand:`, `Sustainability:`, `Show only eco-friendly products`

  * Visible products (Page 1, 9 items):
    * `Safety Goggles` (`ECO` badge, `$24.26`)
    * `Safety Helmet Face Shield` (`ECO` badge, `$35.62`)
    * `Protective Gloves` (`ECO` badge, `$21.42`)
    * `Super-thin Protection Gloves` (`ECO` badge, `$38.45`)
    * `Construction Helmet` (`ECO` badge, `$41.29`)
    * `Ear Protection` (`ECO` badge, `$18.58`)
    * `Screws` (`$6.25`)
    * `Nuts and bolts` (`$5.55`)
    * `Cross-head screws` (`$7.99`)

  * Footer text: `LEARN & EXPLORE` | `This is a DEMO application, used for software testing training purpose. | Privacy Policy | Banner photo by Barn Images on Unsplash.` | `v2.5 | Built 2026-12-22 | Angular 20.0.5`

* Navigation:

  * `Documentation` (top bar) -> `https://testsmith-io.github.io/practice-software-testing/#/`

  * Logo / `Home`  -> `/`

  * `Categories` dropdown -> `Hand Tools` (`/category/hand-tools`), `Power Tools` (`/category/power-tools`), `Other` (`/category/other`), `Special Tools` (`/category/special-tools`), `Rentals` (`/rentals`)

  * `Contact` -> `/contact`

  * `Jane Doe` user menu dropdown -> `My account` (`/account`), `My favorites` (`/account/favorites`), `My profile` (`/account/profile`), `My invoices` (`/account/invoices`), `My messages` (`/account/messages`)

  * Product cards -> `/product/[product-id]` (e.g., `Safety Goggles` -> `/product/01MAGV6TV5VD78DQWN17B6X617`)

  * Footer links: `Learn Test Automation` (`https://onlinecourses.testsmith.io`), `API Spector` (`https://api-spector.dev`), `GitHub` (`https://github.com/testsmith-io/practice-software-testing`), `Privacy Policy` (`/privacy`), `Barn Images` (`https://unsplash.com/@barnimages`), `Unsplash` (`https://unsplash.com/photos/t5YUoHW6zRo`)

* Screenshot:
  * `screenshot others.jpg`
  
## Page: Category: Special Tools

* URL: https://practicesoftwaretesting.com/category/special-tools

* User role: User

* Fields:

  * Field name: Sort dropdown

    * Required or optional: Optional
    
      * Options include: `Name (A - Z)`, `Name (Z - A)`, `Price (High - Low)`, `Price (Low - High)`, `CO₂ Rating (A - E)`, `CO₂ Rating (E - A)`

  * Field name: Filters – By category

    * Required or optional: Optional


  * Field name: Filters – By brand checkboxes

    * Required or optional: Optional

  * Field name: Sustainability – Show only eco-friendly products checkbox

    * Required or optional: Optional


* Actions:

  * Select a sorting option from the **Sort** dropdown

  * Click **Filters** toggle button

  * Toggle any **By brand** or **eco-friendly** filter checkbox

  * Header actions: Click **Testing Guide** button, **Bug Hunting** button, **Categories** dropdown , **Jane Doe** user menu dropdown, or **Language (EN)** dropdown

  * Floating widgets: Click **Live shop activity** toggle button or **Open chat** toggle button

* Visible messages:

  * Top notification bar: `View the Documentation for this application.`

  * Testing notification bar: `Practice Black Box Testing & Bug Hunting`

  * Page heading: `Category: Special Tools`

  * Filter/section labels: `Sort`, `Filters`, `By category:`, `By brand:`, `Sustainability:`, `Show only eco-friendly products`

  * Empty state message: `There are no products found.`

  * Footer text: `LEARN & EXPLORE` | `This is a DEMO application, used for software testing training purpose. | Privacy Policy | Banner photo by Barn Images on Unsplash.` | `v2.5 | Built 2026-12-22 | Angular 20.0.5`

* Navigation:

  * `Documentation` (top bar) -> `https://testsmith-io.github.io/practice-software-testing/#/`

  * Logo / `Home` -> `/`

  * `Categories` dropdown -> `Hand Tools` (`/category/hand-tools`), `Power Tools` (`/category/power-tools`), `Other` (`/category/other`), `Special Tools` (`/category/special-tools`), `Rentals` (`/rentals`)

  * `Contact` -> `/contact`

  * `Jane Doe` user menu dropdown -> `My account` (`/account`), `My favorites` (`/account/favorites`), `My profile` (`/account/profile`), `My invoices` (`/account/invoices`), `My messages` (`/account/messages`)

  * Footer links: `Learn Test Automation` (`https://onlinecourses.testsmith.io`), `API Spector` (`https://api-spector.dev`), `GitHub` (`https://github.com/testsmith-io/practice-software-testing`), `Privacy Policy` (`/privacy`), `Barn Images` (`https://unsplash.com/@barnimages`), `Unsplash` (`https://unsplash.com/photos/t5YUoHW6zRo`)

* Screenshot:
  * `screenshot special_tools.png`

### Product details
## Page: Product Information (Combination Pliers)

* URL: https://practicesoftwaretesting.com/product/01MAF7PY7D2MRRG7W0KAZJ9MQT

* User role: User

* Fields:

  * Field name: Quantity

    * Required or optional: Optional

      * Default value displayed: `1`


* Actions:

  * Click **Decrease quantity (`-`)** button

  * Type into the **Quantity** input field

  * Click **Increase quantity (`+`)** button

  * Click **Add to cart** button

  * Click **Add to favourites** button

  * Click **Compare** button

  * Click any of the 4 **Related products** cards or their **More information** links (`Pliers`, `Bolt Cutters`, `Long Nose Pliers`, `Slip Joint Pliers`)

  * Header actions: Click **Testing Guide** button, **Bug Hunting** button, **Categories** dropdown , **John Doe** user menu dropdown or **Language (EN)** dropdown

  * Floating widgets: Click **Live shop activity** toggle button  or **Open chat** toggle button

* Visible messages:

  * Top notification bar: `View the Documentation for this application.`

  * Testing notification bar: `Practice Black Box Testing & Bug Hunting`

  * Product heading: `Combination Pliers`

  * Category / Brand badges: `Pliers`, `ForgeFlex Tools`

  * Price: `$14.15`

  * CO₂ Rating badge: `A`, `B`, `C`, `D`, `E` (`D` highlighted)

  * Product description: `Versatile combination pliers designed for gripping, bending, and cutting wire with ease. Featuring chrome vanadium steel construction with induction-hardened cutting edges, these pliers deliver excellent grip and leverage for a wide range of tasks. The precision-machined jaws combine flat gripping surfaces with a pipe-grip section and integrated wire cutter for true multi-purpose functionality. Ergonomic bi-component handles reduce hand fatigue during extended use and provide a secure hold even with oily or gloved hands. The joint is precisely fitted to eliminate play and ensure smooth operation over thousands of cycles. Ideal for electricians, mechanics, and DIY enthusiasts tackling everyday projects around the workshop or job site.`

  * Image credit: `Photo by Helinton Fantin on Unsplash.`

  * Section heading: `Specifications`
    * `Handle Material`: `Bi-component`
    * `Length`: `200 mm`
    * `Material`: `Chrome Vanadium Steel`
    * `Warranty`: `2 years`
    * `Weight`: `340 g`

  * Section heading: `Related products`
    * `Pliers` | `More information`
    * `Bolt Cutters` | `More information`
    * `Long Nose Pliers` | `More information`
    * `Slip Joint Pliers` | `More information`

  * Footer text: `LEARN & EXPLORE` | `This is a DEMO application, used for software testing training purpose. | Privacy Policy | Banner photo by Barn Images on Unsplash.` | `v2.5 | Built 2026-12-14 | Angular 20.0.5`

* Navigation:

  * `Documentation` (top bar) -> `https://testsmith-io.github.io/practice-software-testing/#/`

  * Logo / `Home` -> `/`

  * `Categories` dropdown -> `Hand Tools` (`/category/hand-tools`), `Power Tools` (`/category/power-tools`), `Other` (`/category/other`), `Special Tools` (`/category/special-tools`), `Rentals` (`/rentals`)

  * `Contact` -> `/contact`

  * `Sign in` (captured in `product information.txt`) -> `/auth/login`

  * Image credit links: `Helinton Fantin` (`https://unsplash.com/@fantin`), `Unsplash` (`https://unsplash.com/photos/W8BNwvOvW4M`)

  * Related product links:
    * `Pliers` -> `/product/01MAF7PY7GKNMMGHBS03Y806D6`
    * `Bolt Cutters` -> `/product/01MAF7PY7J2YR3ETA0Z3R3NC8A`
    * `Long Nose Pliers` -> `/product/01MAF7PY7M0NDRZMZC75GC19M5`
    * `Slip Joint Pliers` -> `/product/01MAF7PY7ND6WNZ34NHEE89CRD`

  * Footer links: `Learn Test Automation` (`https://onlinecourses.testsmith.io`), `API Spector` (`https://api-spector.dev`), `GitHub` (`https://github.com/testsmith-io/practice-software-testing`), `Privacy Policy` (`/privacy`), `Barn Images` (`https://unsplash.com/@barnimages`), `Unsplash` (`https://unsplash.com/photos/t5YUoHW6zRo`)

* Screenshot:
  * `screenshot product information.jpg`

### Contact
## Page: Contact

* URL: https://practicesoftwaretesting.com/contact

* User role: User

* Fields:

  * Field name: Subject 

    * Required or optional: Required 
    
      * Options: `Select a subject *`, `Customer service`, `Webmaster`, `Return`, `Payments`, `Warranty`, `Status of my order` 

      * Submitting with no subject selected highlights the dropdown with a red border and exclamation icon, and displays the alert `Subject is required`

  * Field name: Message *

    * Required or optional: Required

    * Observed validation:

      * Submitting with an empty field highlights the textarea with a red border and exclamation icon, and displays the alert `Message is required`

  * Field name: Attachment

    * Required or optional: Optional 

    * Observed validation:

      * Helper text displayed below input: `Only files with the txt extension are allowed, and files must be 0kb.`

* Actions:

  * Select an option from the **Subject** dropdown

  * Type into the **Message \*** textarea 

  * Click **Browse...** on the **Attachment** file input to attach a file

  * Click **Send** submit button 

  * Header actions: Click **Testing Guide** button, **Bug Hunting** button, **Categories** dropdown, **Jane Doe** user menu dropdown, or **Language (EN)** dropdown 

  * Floating widgets: Click **Live shop activity** toggle button or **Open chat** toggle button

* Visible messages:

  * Top notification bar: `View the Documentation for this application.`

  * Testing notification bar: `Practice Black Box Testing & Bug Hunting`

  * Page heading: `Contact`

  * Greeting / instruction text: `Hello Jane Doe, please fill out this form to submit your message.`

  * Default dropdown option: `Select a subject *`

  * File input default text: `No file selected.`

  * Attachment helper text: `Only files with the txt extension are allowed, and files must be 0kb.`

  * Validation error messages (on empty submit):
    * `Subject is required`
    * `Message is required`

  * Footer text: `LEARN & EXPLORE` | `This is a DEMO application, used for software testing training purpose. | Privacy Policy | Banner photo by Barn Images on Unsplash.` | `v2.5 | Built 2026-12-14 | Angular 20.0.5`

* Navigation:

  * `Documentation` (top bar) -> `https://testsmith-io.github.io/practice-software-testing/#/`

  * Logo / `Home`  -> `/`

  * `Categories` dropdown -> `Hand Tools` (`/category/hand-tools`), `Power Tools` (`/category/power-tools`), `Other` (`/category/other`), `Special Tools` (`/category/special-tools`), `Rentals` (`/rentals`)

  * `Contact`  -> `/contact`

  * `Jane Doe` user menu dropdown -> `My account` (`/account`), `My favorites` (`/account/favorites`), `My profile` (`/account/profile`), `My invoices` (`/account/invoices`), `My messages` (`/account/messages`)

  * Footer links: `Learn Test Automation` (`https://onlinecourses.testsmith.io`), `API Spector` (`https://api-spector.dev`), `GitHub` (`https://github.com/testsmith-io/practice-software-testing`), `Privacy Policy` (`/privacy`), `Barn Images` (`https://unsplash.com/@barnimages`), `Unsplash` (`https://unsplash.com/photos/t5YUoHW6zRo`)

* Screenshot:
  * `screenshot Contact.png` (Default Registered User view)
  * `screenshot Contact with error message.png` (Error state – empty required fields submitted)

### User Account
## Page: My account

* URL: https://practicesoftwaretesting.com/account

* User role: User


* Actions:

  * Click **Favorites** button/link

  * Click **Profile** button/link

  * Click **Invoices** button/link

  * Click **Messages** button/link

  * Header actions: Click **Testing Guide** button, **Bug Hunting** button, **Categories** dropdown, **Jack Howe** user menu dropdown, **Shopping Cart** link or **Language (EN)** dropdown

  * Floating widgets: Click **Live shop activity** toggle button  or **Open chat** toggle button 

* Visible messages:

  * Top notification bar: `View the Documentation for this application.`

  * Testing notification bar: `Practice Black Box Testing & Bug Hunting`

  * Page heading: `My account`

  * Intro / helper text: `Here you can manage your profile, favorites and orders.`

  * Cart badge count: `1`

  * Footer text: `LEARN & EXPLORE` | `This is a DEMO application, used for software testing training purpose. | Privacy Policy | Banner photo by Barn Images on Unsplash.` | `v2.5 | Built 2026-12-22 | Angular 20.0.5`

* Navigation:

  * `Documentation` (top bar) -> `https://testsmith-io.github.io/practice-software-testing/#/`

  * Logo / `Home` -> `/`

  * `Categories` dropdown -> `Hand Tools` (`/category/hand-tools`), `Power Tools` (`/category/power-tools`), `Other` (`/category/other`), `Special Tools` (`/category/special-tools`), `Rentals` (`/rentals`)

  * `Contact`  -> `/contact`

  * `Jack Howe` user menu dropdown -> `My account` (`/account`), `My favorites` (`/account/favorites`), `My profile` (`/account/profile`), `My invoices` (`/account/invoices`), `My messages` (`/account/messages`)

  * Shopping Cart icon  -> `/checkout`

  * Account section links:
    * `Favorites` -> `/account/favorites`
    * `Profile`  -> `/account/profile`
    * `Invoices`  -> `/account/invoices`
    * `Messages`  -> `/account/messages`

  * Footer links: `Learn Test Automation` (`https://onlinecourses.testsmith.io`), `API Spector` (`https://api-spector.dev`), `GitHub` (`https://github.com/testsmith-io/practice-software-testing`), `Privacy Policy` (`/privacy`), `Barn Images` (`https://unsplash.com/@barnimages`), `Unsplash` (`https://unsplash.com/photos/t5YUoHW6zRo`)

* Screenshot:
  * `screenshot My account.png` 


### Cart and checkout
## Page: Checkout - Step 1: Cart

* URL: https://practicesoftwaretesting.com/checkout

* User role: User

* Fields:

  * Field name: Quantity

    * Required or optional: Optional

* Actions:

  * Adjust item quantity in the **Quantity** input

  * Click **Remove item (`x`)** red button on the cart row

  * Click **Continue Shopping** button

  * Click **Proceed to checkout** button

  * Header actions: Click **Testing Guide** button, **Bug Hunting** button, **Categories** dropdown, **Jane Doe** user menu dropdown , **Shopping Cart** link, or **Language (EN)** dropdown 

  * Floating widgets: Click **Live shop activity** toggle button or **Open chat** toggle button 
* Visible messages:

  * Top notification bar: `View the Documentation for this application.`

  * Testing notification bar: `Practice Black Box Testing & Bug Hunting`

  * Stepper labels: `1 CART`, `2 SIGN IN`, `3 BILLING ADDRESS`, `4 PAYMENT`

  * Table headers: `Item`, `Quantity`, `Price`, `Total`

  * Cart item row: `Combination Pliers` | Quantity `1` | Price `$14.15` | Total `$14.15`

  * Cart summary total: `Total` | `$14.15`

  * Footer text: `LEARN & EXPLORE` | `This is a DEMO application, used for software testing training purpose. | Privacy Policy | Banner photo by Barn Images on Unsplash.` | `v2.5 | Built 2026-12-22 | Angular 20.0.5`

* Navigation:

  * `Documentation` (top bar) -> `https://testsmith-io.github.io/practice-software-testing/#/`

  * Logo / `Home` -> `/`

  * `Categories` dropdown -> `Hand Tools` (`/category/hand-tools`), `Power Tools` (`/category/power-tools`), `Other` (`/category/other`), `Special Tools` (`/category/special-tools`), `Rentals` (`/rentals`)

  * `Contact`  -> `/contact`

  * `Jane Doe` user menu dropdown -> `My account` (`/account`), `My favorites` (`/account/favorites`), `My profile` (`/account/profile`), `My invoices` (`/account/invoices`), `My messages` (`/account/messages`)

  * Shopping Cart icon  -> `/checkout`

  * Footer links: `Learn Test Automation` (`https://onlinecourses.testsmith.io`), `API Spector` (`https://api-spector.dev`), `GitHub` (`https://github.com/testsmith-io/practice-software-testing`), `Privacy Policy` (`/privacy`), `Barn Images` (`https://unsplash.com/@barnimages`), `Unsplash` (`https://unsplash.com/photos/t5YUoHW6zRo`)

* Screenshot:
  * `screenshot 01 cart page 1_2.png` (Registered User view – `Jane Doe`)

---

## Page: Checkout - Step 2: Sign in

* URL: https://practicesoftwaretesting.com/checkout

* User role: Both Registered User  and Guest / Unauthenticated 

* Fields:

  * **Logged-in state (`screenshot 02 cart page 2 with logged in user_2.png`):** None (no form inputs rendered)

  * **Sign in tab (`02.1 cart page 2 sign in.txt`, `screenshot 02 cart page 2.1 sign in_2.png`):**

    * Field name: Email address *

      * Required or optional: Required 


    * Field name: Password *

      * Required or optional: Required 

  * **Continue as Guest tab :**

    * Field name: Email address *

      * Required or optional: Required 

        * Submitting with an empty field highlights the input with a red border and exclamation icon, and displays the alert `Email is required`

    * Field name: First name *

      * Required or optional: Required 

        * Submitting with an empty field highlights the input with a red border and exclamation icon, and displays the alert `First name is required`

    * Field name: Last name *

      * Required or optional: Required 
        * Submitting with an empty field highlights the input with a red border and exclamation icon, and displays the alert `Last name is required`

* Actions:

  * **Logged-in state:** Click **Proceed to checkout** button

  * **Unauthenticated state:** Switch between **Sign in**  and **Continue as Guest**  tabs

  * **Sign in tab:** Type **Email address \*** , type **Password \*** , click **Login** submit button, or click **Register your account** **Forgot your Password?** 

  * **Continue as Guest tab:** Type **Email address \*** , **First name \*** , **Last name \*** , and click **Continue as Guest** submit button , disabled/grayed out visually when invalid

  * Header actions: Click **Testing Guide** button, **Bug Hunting** button, **Categories** dropdown , **Jane Doe** user menu (when signed in) or **Sign in** link (when logged out), **Shopping Cart** link , or **Language (EN)** dropdown

  * Floating widgets: Click **Live shop activity** toggle button  or **Open chat** toggle button 

* Visible messages:

  * Top notification bar: `View the Documentation for this application.`

  * Testing notification bar: `Practice Black Box Testing & Bug Hunting`

  * Stepper labels: `1 CART`, `2 SIGN IN`, `3 BILLING ADDRESS`, `4 PAYMENT`

  * Logged-in banner: `Hello Jane Doe, you are already logged in. You can proceed to checkout.`

  * Sign in tab copy: `Login`, `Email address *`, `Password *`, `Not yet an account? Register your account`, `Forgot your Password?`

  * Continue as Guest tab copy: `Continue as Guest`, `Checkout without creating an account`, `Email address *`, `First name *`, `Last name *`

  * Continue as Guest validation errors (on empty submit):
    * `Email is required`
    * `First name is required`
    * `Last name is required`

  * Footer text: `LEARN & EXPLORE` | `This is a DEMO application, used for software testing training purpose. | Privacy Policy | Banner photo by Barn Images on Unsplash.` | `v2.5 | Built 2026-12-22 | Angular 20.0.5`

* Navigation:

  * `Sign in` tab -> `#signin-tab`

  * `Continue as Guest` tab -> `#guest-tab`

  * `Register your account`  -> `/auth/register`

  * `Forgot your Password?`  -> `/auth/forgot-password`

  * Header & footer links match the standard checkout navigation (`/`, `/category/*`, `/contact`, `/account*`, `/checkout`, and external/footer links)

* Screenshot:
  * `screenshot 02 cart page 2 with logged in user_2.png` (Registered User view – `Jane Doe`)
  * `screenshot 02 cart page 2.1 sign in_2.png` (Guest view – `Sign in` tab)
  * `screenshot 02 cart page 2.2 continue as guest_2.png` (Guest view – `Continue as Guest` tab)
  * `screenshot 02 cart page 2.2a continue as guest with error message.png` (Guest view – `Continue as Guest` error state)

---

## Page: Checkout - Step 3: Billing Address

* URL: https://practicesoftwaretesting.com/checkout

* User role: User (Registered / Authenticated – displayed as `Jane Doe`)

* Fields:

  * Field name: Country (`Your country *`)

    * Required or optional: Required 

  * Field name: Postal code (`Your Postcode *`)

    * Required or optional: Required 

  * Field name: House number (`e.g. 42 *`)

    * Required or optional: Required 

  * Field name: Street (`Your Street *`)

    * Required or optional: Required 

  * Field name: City (`Your City *`)

    * Required or optional: Required 

  * Field name: State (`State *`)

    * Required or optional: Required 

* Actions:

  * Select a country from **Country** 

  * Type into **Postal code** , **House number** , **Street** , **City** , and **State** 

  * Click **Proceed to checkout** button ( appears disabled/muted green when required fields are empty)

  * Header & floating widget actions match the standard checkout layout

* Visible messages:

  * Top notification bar: `View the Documentation for this application.`

  * Testing notification bar: `Practice Black Box Testing & Bug Hunting`

  * Stepper labels: `1 CART`, `2 SIGN IN`, `3 BILLING ADDRESS`, `4 PAYMENT`

  * Page heading: `Billing Address`

  * Helper text below Country dropdown: `Enter country, postal code and house number. We will fill in the rest automatically.`

  * Field labels & placeholders: `Country`, `Postal code` (`Your Postcode *`), `House number` (`e.g. 42 *`), `Street` (`Test street 98`), `City` (`Vienna`), `State` (`State *`)

  * Footer text: `LEARN & EXPLORE` | `This is a DEMO application, used for software testing training purpose. | Privacy Policy | Banner photo by Barn Images on Unsplash.` | `v2.5 | Built 2026-12-22 | Angular 20.0.5`

* Navigation:

  * Header, account dropdown, cart (`/checkout`), and footer links match the standard checkout navigation

* Screenshot:
  * `screenshot 03 cart page 3.png` (Registered User view – `Jane Doe`)

---

## Page: Checkout - Step 4: Payment

* URL: https://practicesoftwaretesting.com/checkout

* User role: User 

* Fields:

  * Field name: Choose your payment method

    * Required or optional: Required 

    * Observed validation:

      * Options : `Choose your payment method`, `Bank Transfer`, `Cash on Delivery`, `Credit Card`, `Buy Now Pay Later` (truncated)


* Actions:

  * Select a payment method from **Choose your payment method**

  * Click **Check payment** button ( appears disabled/muted green when no payment method is selected)

  * Header & floating widget actions match the standard checkout layout

* Visible messages:

  * Top notification bar: `View the Documentation for this application.`

  * Testing notification bar: `Practice Black Box Testing & Bug Hunting`

  * Stepper labels: `1 CART`, `2 SIGN IN`, `3 BILLING ADDRESS`, `4 PAYMENT`

  * Page heading: `Payment`

  * Default dropdown option: `Choose your payment method`

  * Validation error alert : `Payment method is required.`

  * Footer text: `LEARN & EXPLORE` | `This is a DEMO application, used for software testing training purpose. | Privacy Policy | Banner photo by Barn Images on Unsplash.` | `v2.5 | Built 2026-12-22 | Angular 20.0.5`

* Navigation:

  * Header, account dropdown, cart (`/checkout`), and footer links match the standard checkout navigation

* Screenshot:
  * `screenshot 04 cart page 4.png` 