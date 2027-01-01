const frameOneContent = `
    <!DOCTYPE html>
    <html>
    <head>
        <style>
            body {
                margin: 0;
                padding: 30px;
                font-family: Arial, sans-serif;
                text-align: center;
                color: #263b50;
                background: #ffffff;
            }
            h2 {
                color: #3478bd;
                font-weight: 500;
            }
        </style>
    </head>
    <body>
        <h2>Welcome to Frame One</h2>
        <p>This is the content displayed inside the first frame.</p>
    </body>
    </html>
`;

const frameTwoContent = `
    <!DOCTYPE html>
    <html>
    <head>
        <style>
            body {
                margin: 0;
                font-family: Arial, sans-serif;
                color: #263b50;
                background: #f1f4f8;
            }
            header {
                padding: 18px;
                color: white;
                background: #347fa8;
                text-align: center;
                font-size: 20px;
            }
            main {
                padding: 22px;
                line-height: 1.7;
            }
            .content-box {
                margin-top: 20px;
                padding: 18px;
                background: white;
                border-left: 4px solid #347fa8;
            }
        </style>
    </head>
    <body>
        <header>Magnus</header>
        <main>
            <h2>Welcome to JALA Academy</h2>
            <p>The world's best up-skilling academy.</p>
            <p>
                Learn technologies through practical examples
                and improve your technical skills.
            </p>
            <div class="content-box">
                <h3>Learn by Doing</h3>
                <p>
                    Practice programming, testing, automation
                    and software development concepts.
                </p>
            </div>
            <p>
                Explore learning resources and build your
                knowledge through consistent practice.
            </p>
        </main>
    </body>
    </html>
`;

const frameThreeContent = `
    <!DOCTYPE html>
    <html>
    <head>
        <style>
            body {
                margin: 0;
                padding: 20px;
                font-family: Arial, sans-serif;
                background: #f4f6f9;
                color: #263b50;
            }
            .nested-frame {
                padding: 20px;
                background: white;
                border: 2px solid #347fa8;
                text-align: center;
            }
            h3 {
                color: #3478bd;
            }
        </style>
    </head>
    <body>
        <div class="nested-frame">
            <h3>Nested Frame Content</h3>
            <p>This content is displayed inside Frame Three.</p>
            <p>It demonstrates an embedded frame within the page.</p>
        </div>
    </body>
    </html>
`;

function Frames() {
    return (
        <div className="employee-page frames-page">
            <h1>Frames</h1>

            <section className="frames-section">
                <h2>Frame One</h2>
                <iframe
                    title="Frame One"
                    srcDoc={frameOneContent}
                    className="frame-window frame-one"
                />
            </section>

            <section className="frames-section">
                <h2>Frame Two</h2>
                <iframe
                    title="Frame Two"
                    srcDoc={frameTwoContent}
                    className="frame-window frame-two"
                />
            </section>

            <section className="frames-section">
                <h2>Frame Three</h2>
                <iframe
                    title="Frame Three"
                    srcDoc={frameThreeContent}
                    className="frame-window frame-three"
                />
            </section>
        </div>
    );
}

export default Frames;