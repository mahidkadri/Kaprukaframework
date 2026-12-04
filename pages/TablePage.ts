import {Page, Locator, expect} from '@playwright/test';
import { BasePage_SOLID } from './BasePage_SOLID';

//interface representing table row data

export interface TableRowData
{
    lastName:string;
    email:string;
}

export class TablePage extends BasePage_SOLID
{
    readonly table: Locator;
    constructor(page: Page)
    {
        super(page);

        this.table = page.locator('table').first();
    }

    async goto(): Promise<void>
    {
        await this.navigate('https://assertqa.com/practice/webtables');
    }
    async isLoaded(): Promise<void> {
        await expect(this.table).toBeVisible({timeout: 10000})
    }
    //get all data rows excluding header
    private getRows(): Locator{
        return this.table.locator('tbody tr');
    }

    //get the total number of rows
    async getRowCount(): Promise<number>
    {
        return await this.getRows().count();
    }
    //get last name and email from particular row
    async getRowData(rowIndex: number):Promise<TableRowData>
    {
        //lastname and email - table
        //table - rows - cells
        const row = this.getRows().nth(rowIndex);
        const cells = row.locator('td');
        const lastName = await cells.nth(2).textContent();
        const email = await cells.nth(3).textContent();

        return{
            lastName: lastName?.trim() || '',
            email: email?.trim() || ''
        };
    }

    //get data from every row
    async getAllRowsData(): Promise<TableRowData[]>
    {
        const rowCount = await this.getRowCount();
        const rowsData: TableRowData[] = [];

        for (let i = 0; i<rowCount; i++)
        {
            const data = await this.getRowData(i);
            rowsData.push(data);
            console.log(data);

        }
        return rowsData;
    }

    async validateRowData(rowData: TableRowData): Promise<void>
    {
        expect(rowData.lastName).toBeTruthy();
        expect(rowData.email).toBeTruthy();
        console.log('LastName:', rowData.lastName);
        console.log('email', rowData.email);
    }

}