import Footer from '../Footer';

export default function FooterExample() {
  return (
    <Footer
      onWhatsApp={() => console.log('WhatsApp clicked')}
    />
  );
}
