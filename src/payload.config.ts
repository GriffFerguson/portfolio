// storage-adapter-import-placeholder
import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
// import sharp from 'sharp'
console.log(process.env)
import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { PortfolioItems } from './collections/PortfolioItem'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)
export default buildConfig({
    admin: {
        user: Users.slug,
        importMap: {
            baseDir: path.resolve(dirname),
        },
    },
    collections: [Users, Media, PortfolioItems],
    editor: lexicalEditor(),
    secret: process.env.PAYLOAD_SECRET || '',
    typescript: {
        outputFile: path.resolve(dirname, 'payload-types.ts'),
    },
    db: mongooseAdapter({
        url: `mongodb://${process.env.DB_USER}:${process.env.DB_PASSWORD}@${process.env.DATABASE_URI}` || '',
    }),
    // sharp,
    plugins: [],
    // email: nodemailerAdapter({
    //     defaultFromAddress: "cms@griffsvoid.org",
    //     defaultFromName: "GriffsVoid CMS",
    //     transportOptions: {
    //         host: process.env.EMAIL_HOSTNAME,
    //         port: process.env.EMAIL_PORT,
    //         auth: {
    //             user: process.env.EMAIL_USER,
    //             pass: process.env.EMAIL_PASSWORD
    //         }
    //     }
    // })
})
