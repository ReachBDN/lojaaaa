import HeroSection from '../HeroSection';
import heroImage from '@assets/generated_images/Hero_section_children_lifestyle_38973019.png';

export default function HeroSectionExample() {
  return (
    <HeroSection
      imageSrc={heroImage}
      title="Empório Baby Kids: Estilo e Amor"
      subtitle="Nova Coleção"
      description="🎀 Referência em moda infantil de 0 a 16 anos • 💝 Vista seu filho(a) com estilo, conforto e amor"
      onViewCollection={() => console.log('View collection clicked')}
      onWhatsApp={() => console.log('WhatsApp clicked')}
    />
  );
}
