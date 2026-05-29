import * as XLSX from 'xlsx';

export class ExcelUtil {

    static getData(sheetName: string) {

        const workbook = XLSX.readFile(
            'src/test-data/saucedemo.xlsx'
        );

        const sheet = workbook.Sheets[sheetName];

        return XLSX.utils.sheet_to_json(sheet);
    }
}