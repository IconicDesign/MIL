import sql from 'mssql';

export default defineEventHandler(async (event) => {
    const config = {
        user: 'milstore',             // Your SQL username
        password: '1234', 
        server: '8.tcp.ngrok.io',    // Or your IP address
        database: 'mil',
        options: {
            encrypt: false,             // Must be false for SQL 2008
            trustServerCertificate: true, 
            // SQL 2008 often requires this to allow older TLS versions:
            cryptoCredentialsDetails: {
                minVersion: 'TLSv1'
            }
        },
        port: 12023,

    };

    try {
        let pool = await sql.connect(config);
        let result = await pool.request().query('SELECT Uid, Name, Price, picPath FROM Books');
        return result.recordset;
    } catch (err) {
        return { error: err.message };
    }
});