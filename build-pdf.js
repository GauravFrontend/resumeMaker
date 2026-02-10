import { mdToPdf } from 'md-to-pdf';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

async function buildPDF() {
  try {
    console.log('📄 Building PDF from resume.md...\n');

    // Generate PDF with configuration
    const pdf = await mdToPdf(
      { path: join(__dirname, 'resume.md') },
      {
        dest: join(__dirname, 'resume.pdf'),
        stylesheet: [join(__dirname, 'style.css')],
        body_class: ['resume-container'],
        pdf_options: {
          format: 'Letter',
          margin: {
            top: '0.5in',
            right: '0.75in',
            bottom: '0.5in',
            left: '0.75in',
          },
          printBackground: true,
          preferCSSPageSize: true,
        },
        launch_options: {
          headless: 'new',
          args: ['--no-sandbox', '--disable-setuid-sandbox'],
        },
      }
    ).catch((error) => {
      console.error('❌ Error generating PDF:', error.message);
      process.exit(1);
    });

    if (pdf) {
      console.log('✅ PDF generated successfully!');
      console.log('📍 Location: resume.pdf\n');
      console.log('💡 Tip: You can print directly from the browser preview (Ctrl+P) as well!');
    }
  } catch (error) {
    console.error('❌ Build failed:', error.message);
    process.exit(1);
  }
}

buildPDF();
