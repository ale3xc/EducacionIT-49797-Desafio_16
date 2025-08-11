import fs from "node:fs"
import colors from "colors"
import { create } from "node:domain";

// Create File
export function createFile(fileName, fileContent) {

    const filePath = `./files/${fileName}`
    const bufferContent = new Uint8Array(Buffer.from(fileContent))

    fs.writeFile(
        filePath,
        bufferContent,
        (err) => {
            if (err) {
                console.error(colors.red(`❌ Error al crear el archivo: ${err.message}`))
            } else {
                console.log(colors.green(`✅ Archivo "${fileName}" creado con éxito.`))
            }
        });

}

// Read File
export function readFile(fileName) {

    const filePath = `./files/${fileName}`

    const file = fs.readFileSync(filePath)
    const content = file.toString()

    if (!content) {
        console.error(colors.red(`❌ Error al leer el archivo: ${filePath}`))
    } else {
        console.error(colors.blue(`📄 fileContent del archivo "${filePath}":`), content)
    }

}

// Edit File
export function editFile(fileName, newfileContent) {

    const filePath = `./files/${fileName}`

    if (fs.existsSync(filePath)) {

        const file = fs.readFileSync(filePath)
        const initialContentFile = file.toString()

        const buffer = new Uint8Array(Buffer.from(`${initialContentFile}\n${newfileContent}`))

        fs.writeFile(
            filePath,
            buffer,
            err => {
                if (err) console.error(colors.red(`❌ Error al modificar el archivo: ${err.message}`));
                else console.log(colors.green(`Archivo "${fileName}" modificado con éxito.`));
            }
        )
    } else {
        createFile(fileName, fileContent)
    }

}

// Delete FIle
export function deleteFile(fileName) {
    const filePath = `./files/${fileName}`

    fs.rm(filePath,
        err => {
            if (err) console.error(colors.red(`❌ Error al eliminar el archivo: ${err.message}`))
            else console.log(colors.green(`🗑 Archivo "${fileName}" eliminado con éxito.`))
        }
    )

}