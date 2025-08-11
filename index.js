import process from 'node:process';
import * as utils from './src/utils.js';
import colors from "colors";

// process.argv[0] -> ruta de node
// process.argv[1] -> ruta del script
// process.argv[2] -> acción (crear, leer, modificar, eliminar)
// process.argv[3] -> nombre del archivo
// process.argv[4] -> fileContent (solo para crear o modificar)
const [, , action, fileName, ...fileContentArray] = process.argv;

const fileContent = fileContentArray.join(" ");


switch (action) {
    case "crear":
        utils.createFile(fileName, fileContent);
        break;
    case "leer":
         utils.readFile(fileName);
        break;
    case "modificar":
        utils.editFile(fileName, fileContent);
        break;
    case "eliminar":
        utils.deleteFile(fileName);
        break;
    default:
        console.log(colors.red("⚠ Acción no reconocida. Usa: crear, leer, modificar, eliminar."));
}
