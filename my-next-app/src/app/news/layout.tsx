export default function RootLayout(
    { children }: { children: React.ReactNode }
){
    return (
        <html>
            <body>
                <header style={ { backgroundColor: "#f5f5f5", padding: "1rem" } }>
                    <h1>News Section</h1>
                </header>
                {children}
            </body>
        </html>
    )
}
