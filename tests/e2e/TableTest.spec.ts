import { expect, test } from '@playwright/test';
import { TablePage } from '../../pages/TablePage';

test('should load the table and validate its row data', async ({ page }) => {
    const tablePage = new TablePage(page);

    await tablePage.goto();
    await tablePage.isLoaded();

    const rowCount = await tablePage.getRowCount();
    expect(rowCount).toBeGreaterThan(0);

    const rowsData = await tablePage.getAllRowsData();
    expect(rowsData).toHaveLength(rowCount);

    for (const rowData of rowsData) {
        await tablePage.validateRowData(rowData);
    }
});
