# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\webTable.spec.ts >> Extractig last nmae and email 
- Location: tests\e2e\webTable.spec.ts:4:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.textContent: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('table').first().locator('tbody tr').nth(undefined).locator('td').nth(2)

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - link "Skip to main content" [ref=e2] [cursor=pointer]:
    - /url: "#main-content"
  - banner [ref=e3]:
    - generic [ref=e5]:
      - link [ref=e7] [cursor=pointer]:
        - /url: /
        - img "AssertQA" [ref=e8]
      - navigation [ref=e9]:
        - link "Home" [ref=e10] [cursor=pointer]:
          - /url: /
        - button "Services" [ref=e12] [cursor=pointer]
        - link "Practice" [ref=e15] [cursor=pointer]:
          - /url: /practice
        - link "Blog" [ref=e16] [cursor=pointer]:
          - /url: /blog
        - link "Why Us" [ref=e17] [cursor=pointer]:
          - /url: /why-assertqa
        - link "About Us" [ref=e18] [cursor=pointer]:
          - /url: /about
        - link "Contact Us" [ref=e19] [cursor=pointer]:
          - /url: /contact
      - button "Get Started" [ref=e21] [cursor=pointer]
  - generic [ref=e24]:
    - generic [ref=e25]:
      - generic [ref=e28]:
        - generic [ref=e29]:
          - generic [ref=e30]: "New free practice labs: test an HTML canvas and a Three.js 3D scene."
          - generic [ref=e31]:
            - generic [ref=e32]: •
            - link "Try Canvas" [ref=e33] [cursor=pointer]:
              - /url: /practice/canvas
          - generic [ref=e34]:
            - generic [ref=e35]: •
            - link "Try Three.js" [ref=e36] [cursor=pointer]:
              - /url: /practice/threejs
        - generic [ref=e37]: ///
      - generic [ref=e39]:
        - generic [ref=e40]:
          - generic [ref=e41]: "New free practice labs: test an HTML canvas and a Three.js 3D scene."
          - generic [ref=e42]:
            - generic [ref=e43]: •
            - link "Try Canvas" [ref=e44] [cursor=pointer]:
              - /url: /practice/canvas
          - generic [ref=e45]:
            - generic [ref=e46]: •
            - link "Try Three.js" [ref=e47] [cursor=pointer]:
              - /url: /practice/threejs
        - generic [ref=e48]: ///
    - generic [ref=e49]:
      - generic [ref=e51]:
        - generic [ref=e52]:
          - generic [ref=e53]: "New free practice labs: test an HTML canvas and a Three.js 3D scene."
          - generic [ref=e54]:
            - generic [ref=e55]: •
            - link "Try Canvas" [ref=e56] [cursor=pointer]:
              - /url: /practice/canvas
          - generic [ref=e57]:
            - generic [ref=e58]: •
            - link "Try Three.js" [ref=e59] [cursor=pointer]:
              - /url: /practice/threejs
        - generic [ref=e60]: ///
      - generic [ref=e62]:
        - generic [ref=e63]:
          - generic [ref=e64]: "New free practice labs: test an HTML canvas and a Three.js 3D scene."
          - generic [ref=e65]:
            - generic [ref=e66]: •
            - link "Try Canvas" [ref=e67] [cursor=pointer]:
              - /url: /practice/canvas
          - generic [ref=e68]:
            - generic [ref=e69]: •
            - link "Try Three.js" [ref=e70] [cursor=pointer]:
              - /url: /practice/threejs
        - generic [ref=e71]: ///
  - main [ref=e73]:
    - navigation "Breadcrumb" [ref=e74]:
      - list [ref=e75]:
        - listitem [ref=e76]:
          - link "Home" [ref=e77] [cursor=pointer]:
            - /url: /
        - listitem [ref=e78]:
          - generic [ref=e79]: ›
          - link "Practice" [ref=e80] [cursor=pointer]:
            - /url: /practice
        - listitem [ref=e81]:
          - generic [ref=e82]: ›
          - generic [ref=e83]: Web Tables
    - generic [ref=e85]:
      - generic [ref=e86]:
        - generic [ref=e87]: Automation Practice
        - heading "Web Tables Practice" [level=1] [ref=e94]
        - paragraph [ref=e95]: Practice testing web tables with sorting, filtering, pagination, and various data assertions.
      - generic [ref=e96]:
        - heading "What you can practice here" [level=2] [ref=e97]
        - paragraph [ref=e98]: A free web table with 15 employee records to automate with Selenium, Cypress, or Playwright. No sign-up, no rate limits.
        - list [ref=e99]:
          - listitem [ref=e100]:
            - generic [ref=e101]: +
            - text: The table ships without data-cy hooks, so you locate rows and cells with XPath, CSS, or text matching, the same way you would on a real application.
          - listitem [ref=e102]:
            - generic [ref=e103]: +
            - text: Sorting, search, dropdown filters, and pagination work together, so combined filters and filtered pagination are both testable.
          - listitem [ref=e104]:
            - generic [ref=e105]: +
            - text: The summary values are computed from the filtered rows, so your assertions change as the table changes.
      - generic [ref=e106]:
        - generic [ref=e107]:
          - generic [ref=e108]:
            - searchbox "Search employees" [ref=e113]
            - generic [ref=e114]:
              - combobox "Filter by department" [ref=e118]:
                - option "All Depts" [selected]
                - option "Design"
                - option "Engineering"
                - option "Executive"
                - option "Finance"
                - option "HR"
                - option "Marketing"
                - option "Product"
                - option "QA"
                - option "Sales"
              - combobox "Filter by status" [ref=e119]:
                - option "All Status" [selected]
                - option "Active"
                - option "On Leave"
                - option "Terminated"
              - button "Reset" [ref=e120] [cursor=pointer]
          - generic [ref=e124]: Showing 5 of 15 results
        - generic [ref=e125]:
          - table [ref=e128]:
            - rowgroup [ref=e129]:
              - row [ref=e130]:
                - columnheader "ID" [ref=e131] [cursor=pointer]
                - columnheader "First Name" [ref=e137] [cursor=pointer]
                - columnheader "Last Name" [ref=e143] [cursor=pointer]
                - columnheader "Email" [ref=e149] [cursor=pointer]
                - columnheader "Age" [ref=e155] [cursor=pointer]
                - columnheader "Salary" [ref=e161] [cursor=pointer]
                - columnheader "Dept" [ref=e167] [cursor=pointer]
                - columnheader "Status" [ref=e173] [cursor=pointer]
            - rowgroup [ref=e179]:
              - row [ref=e180]:
                - cell "1" [ref=e181]
                - cell "John" [ref=e182]
                - cell "Smith" [ref=e183]
                - cell "john.smith@company.com" [ref=e184]
                - cell "35" [ref=e185]
                - cell "$75,000" [ref=e186]
                - cell "Engineering" [ref=e187]
                - cell "Active" [ref=e188]
              - row [ref=e190]:
                - cell "2" [ref=e191]
                - cell "Sarah" [ref=e192]
                - cell "Johnson" [ref=e193]
                - cell "sarah.j@company.com" [ref=e194]
                - cell "28" [ref=e195]
                - cell "$65,000" [ref=e196]
                - cell "Marketing" [ref=e197]
                - cell "Active" [ref=e198]
              - row [ref=e200]:
                - cell "3" [ref=e201]
                - cell "Michael" [ref=e202]
                - cell "Williams" [ref=e203]
                - cell "m.williams@company.com" [ref=e204]
                - cell "42" [ref=e205]
                - cell "$95,000" [ref=e206]
                - cell "Engineering" [ref=e207]
                - cell "Active" [ref=e208]
              - row [ref=e210]:
                - cell "4" [ref=e211]
                - cell "Emily" [ref=e212]
                - cell "Brown" [ref=e213]
                - cell "emily.brown@company.com" [ref=e214]
                - cell "31" [ref=e215]
                - cell "$55,000" [ref=e216]
                - cell "HR" [ref=e217]
                - cell "On Leave" [ref=e218]
              - row [ref=e220]:
                - cell "5" [ref=e221]
                - cell "David" [ref=e222]
                - cell "Jones" [ref=e223]
                - cell "d.jones@company.com" [ref=e224]
                - cell "45" [ref=e225]
                - cell "$120,000" [ref=e226]
                - cell "Executive" [ref=e227]
                - cell "Active" [ref=e228]
          - generic [ref=e230]:
            - generic [ref=e231]:
              - generic [ref=e232]: "Rows:"
              - combobox "Rows per page" [ref=e233]:
                - option "5" [selected]
                - option "10"
                - option "15"
                - option "25"
            - generic [ref=e234]:
              - generic [ref=e235]: Page 1 of 3
              - generic [ref=e236]:
                - button [disabled] [ref=e237]
                - button [disabled] [ref=e242]
                - button [ref=e245] [cursor=pointer]
                - button [ref=e248] [cursor=pointer]
        - generic [ref=e253]:
          - generic [ref=e254]:
            - generic [ref=e255]: Total Employees
            - generic [ref=e256]: "15"
          - generic [ref=e257]:
            - generic [ref=e258]: Active
            - generic [ref=e259]: "12"
          - generic [ref=e260]:
            - generic [ref=e261]: Avg. Salary
            - generic [ref=e262]: $78,067
          - generic [ref=e263]:
            - generic [ref=e264]: Departments
            - generic [ref=e265]: "9"
      - generic [ref=e267]:
        - heading "🧪 Testing Instructions" [level=3] [ref=e268]
        - generic [ref=e269]:
          - generic [ref=e270]:
            - heading "Test Scenarios:" [level=4] [ref=e271]
            - list [ref=e272]:
              - listitem [ref=e273]: • Assert table has correct number of rows
              - listitem [ref=e274]: • Test column sorting (asc/desc)
              - listitem [ref=e275]: • Verify search filtering works
              - listitem [ref=e276]: • Test pagination navigation
              - listitem [ref=e277]: • Assert cell values by row/column
              - listitem [ref=e278]: • Verify status badge colors
              - listitem [ref=e279]: • Test dropdown filters
          - generic [ref=e280]:
            - heading "🎯 Challenge:" [level=4] [ref=e281]
            - paragraph [ref=e282]: The table has no data-cy attributes! Figure out how to locate and assert table elements on your own.
      - paragraph [ref=e284]: This table contains sample data for QA testing practice. All data is fictional.
      - generic [ref=e288]:
        - generic [ref=e289]:
          - paragraph [ref=e290]: Level up your team
          - heading "Practicing is just the beginning." [level=3] [ref=e291]
          - paragraph [ref=e292]: Whether you need to upskill your QA team, introduce test automation, or get expert consulting, we help companies build quality into their process, not just their code.
        - generic [ref=e293]:
          - link "Talk to Our Experts" [ref=e294] [cursor=pointer]:
            - /url: /contact
          - link "Our Services" [ref=e298] [cursor=pointer]:
            - /url: /services
    - generic [ref=e302]:
      - heading "Need this tested professionally?" [level=2] [ref=e303]
      - paragraph [ref=e304]:
        - text: Automating table assertions for production apps? We run
        - link "test automation services" [ref=e305] [cursor=pointer]:
          - /url: /services/test-automation
        - text: for data-heavy apps and
        - link "accessibility testing services" [ref=e306] [cursor=pointer]:
          - /url: /services/accessibility-testing
        - text: that check tables work with screen readers.
        - link "Get in touch" [ref=e307] [cursor=pointer]:
          - /url: /contact
        - text: to discuss your project.
      - button "Talk to our QA team" [ref=e308] [cursor=pointer]
  - contentinfo [ref=e311]:
    - generic [ref=e312]:
      - generic [ref=e313]:
        - generic [ref=e314]:
          - heading "AssertQA" [level=2] [ref=e315]
          - paragraph [ref=e316]: Professional software quality assurance and testing consulting services. We help businesses build reliable, scalable, and high-quality software through comprehensive testing solutions.
          - generic [ref=e317]:
            - generic [ref=e318]: Belgrade, Serbia
            - link "hi@assertqa.com" [ref=e320] [cursor=pointer]:
              - /url: mailto:hi@assertqa.com
            - link "+381 62 926 5082" [ref=e322] [cursor=pointer]:
              - /url: tel:+381629265082
        - generic [ref=e323]:
          - heading "Services" [level=3] [ref=e324]
          - list [ref=e325]:
            - listitem [ref=e326]:
              - link "Test Automation" [ref=e327] [cursor=pointer]:
                - /url: /services/test-automation
            - listitem [ref=e328]:
              - link "Manual Testing" [ref=e329] [cursor=pointer]:
                - /url: /services/manual-testing
            - listitem [ref=e330]:
              - link "API Testing" [ref=e331] [cursor=pointer]:
                - /url: /services/api-testing
            - listitem [ref=e332]:
              - link "Performance Testing" [ref=e333] [cursor=pointer]:
                - /url: /services/performance-testing
            - listitem [ref=e334]:
              - link "Mobile Testing" [ref=e335] [cursor=pointer]:
                - /url: /services/mobile-testing
            - listitem [ref=e336]:
              - link "Accessibility Testing" [ref=e337] [cursor=pointer]:
                - /url: /services/accessibility-testing
            - listitem [ref=e338]:
              - link "Agentic QA" [ref=e339] [cursor=pointer]:
                - /url: /services/agentic-qa
        - generic [ref=e340]:
          - heading "Company" [level=3] [ref=e341]
          - list [ref=e342]:
            - listitem [ref=e343]:
              - link "About Us" [ref=e344] [cursor=pointer]:
                - /url: /about
            - listitem [ref=e345]:
              - link "Team" [ref=e346] [cursor=pointer]:
                - /url: /team
            - listitem [ref=e347]:
              - link "Case Studies" [ref=e348] [cursor=pointer]:
                - /url: /case-studies
            - listitem [ref=e349]:
              - link "Blog" [ref=e350] [cursor=pointer]:
                - /url: /blog
        - generic [ref=e351]:
          - heading "Support" [level=3] [ref=e352]
          - list [ref=e353]:
            - listitem [ref=e354]:
              - link "Contact" [ref=e355] [cursor=pointer]:
                - /url: /contact
            - listitem [ref=e356]:
              - link "FAQ" [ref=e357] [cursor=pointer]:
                - /url: /faq
            - listitem [ref=e358]:
              - link "Privacy Policy" [ref=e359] [cursor=pointer]:
                - /url: /privacy
            - listitem [ref=e360]:
              - link "Terms" [ref=e361] [cursor=pointer]:
                - /url: /terms
            - listitem [ref=e362]:
              - link "Imprint" [ref=e363] [cursor=pointer]:
                - /url: /imprint
        - generic [ref=e365]:
          - heading "Stay Updated" [level=4] [ref=e366]
          - paragraph [ref=e367]: QA insights and news, straight to your inbox.
          - generic [ref=e368]:
            - generic [ref=e369]: Email address
            - textbox "Email address" [ref=e370]:
              - /placeholder: your@email.com
            - button "Subscribe" [disabled] [ref=e371]
      - generic [ref=e373]:
        - generic [ref=e374]:
          - img "AssertQA Logo" [ref=e375]
          - generic [ref=e376]:
            - generic [ref=e377]: © 2026 AssertQA. All rights reserved.
            - button "Cookie settings" [ref=e379] [cursor=pointer]
            - generic [ref=e380]: v0.112.2
        - link "View ISO/IEC 27001:2022 Certified certificate (opens PDF in new tab)" [ref=e382] [cursor=pointer]:
          - /url: /documents/iso-27001-certificate.pdf
        - generic [ref=e383]:
          - link "Visit our LinkedIn page (opens in new tab)" [ref=e384] [cursor=pointer]:
            - /url: https://www.linkedin.com/company/assertqa
          - link "Visit our X page (opens in new tab)" [ref=e389] [cursor=pointer]:
            - /url: https://x.com/assertqa
          - link "Visit our GitHub page (opens in new tab)" [ref=e392] [cursor=pointer]:
            - /url: https://github.com/assertqa
          - link "Visit our Instagram page (opens in new tab)" [ref=e395] [cursor=pointer]:
            - /url: https://instagram.com/assertqa
          - link "Visit our Clutch page (opens in new tab)" [ref=e399] [cursor=pointer]:
            - /url: https://clutch.co/profile/assertqa
  - alert [ref=e402]
  - dialog "Cookie consent" [ref=e403]:
    - generic [ref=e404]:
      - paragraph [ref=e405]:
        - text: We use analytics cookies (Google Analytics) to understand how visitors use our site. No advertising or tracking across other sites.
        - link "Privacy Policy" [ref=e406] [cursor=pointer]:
          - /url: /privacy
      - generic [ref=e407]:
        - button "Decline" [ref=e408] [cursor=pointer]
        - button "Accept" [ref=e409] [cursor=pointer]
        - button "Close" [ref=e410] [cursor=pointer]
```

# Test source

```ts
  1  | import {Page, Locator, expect} from '@playwright/test';
  2  | import { BasePage_SOLID } from './BasePage_SOLID';
  3  | 
  4  | //interface representing table row data
  5  | 
  6  | export interface TableRowData
  7  | {
  8  |     lastName:string;
  9  |     email:string;
  10 | }
  11 | 
  12 | export class TablePage extends BasePage_SOLID
  13 | {
  14 |     readonly table: Locator;
  15 |     constructor(page: Page)
  16 |     {
  17 |         super(page);
  18 | 
  19 |         this.table = page.locator('table').first();
  20 |     }
  21 | 
  22 |     async goto(): Promise<void>
  23 |     {
  24 |         await this.navigate('https://assertqa.com/practice/webtables');
  25 |     }
  26 |     async isLoaded(): Promise<void> {
  27 |         await expect(this.table).toBeVisible({timeout: 10000})
  28 |     }
  29 |     //get all data rows excluding header
  30 |     private getRows(): Locator{
  31 |         return this.table.locator('tbody tr');
  32 |     }
  33 | 
  34 |     //get the total number of rows
  35 |     async getRowCount(): Promise<number>
  36 |     {
  37 |         return await this.getRows().count();
  38 |     }
  39 |     //get last name and email from particular row
  40 |     async getRowData(rowIndex: number):Promise<TableRowData>
  41 |     {
  42 |         //lastname and email - table
  43 |         //table - rows - cells
  44 |         const row = this.getRows().nth(rowIndex);
  45 |         const cells = row.locator('td');
> 46 |         const lastName = await cells.nth(2).textContent();
     |                                             ^ Error: locator.textContent: Test timeout of 30000ms exceeded.
  47 |         const email = await cells.nth(3).textContent();
  48 | 
  49 |         return{
  50 |             lastName: lastName?.trim() || '',
  51 |             email: email?.trim() || ''
  52 |         };
  53 |     }
  54 | 
  55 |     //get data from every row
  56 |     async getAllRowsData(): Promise<TableRowData[]>
  57 |     {
  58 |         const rowCount = await this.getRowCount();
  59 |         const rowsData: TableRowData[] = [];
  60 | 
  61 |         for (let i = 0; i<rowCount; i++)
  62 |         {
  63 |             const data = await this.getRowData(i);
  64 |             rowsData.push(data);
  65 |             console.log(data);
  66 | 
  67 |         }
  68 |         return rowsData;
  69 |     }
  70 | 
  71 |     async validateRowData(rowData: TableRowData): Promise<void>
  72 |     {
  73 |         expect(rowData.lastName).toBeTruthy();
  74 |         expect(rowData.email).toBeTruthy();
  75 |         console.log('LastName:', rowData.lastName);
  76 |         console.log('email', rowData.email);
  77 |     }
  78 | 
  79 | }
```