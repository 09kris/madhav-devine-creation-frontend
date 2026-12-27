import { Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Injectable({ providedIn: 'root' })
export class SeoService {
  private defaultTitle = 'MadhavDevineCreation - Premium Pooja Items & LadduGopal Poshak';
  private defaultDesc = 'Shop authentic Hindu Pooja items, LadduGopal Poshak, accessories and more at MadhavDevineCreation. Quality products for your devotion.';

  constructor(private meta: Meta, private title: Title) {}

  setDefault() {
    this.set(this.defaultTitle, this.defaultDesc, 'pooja items, laddugopal poshak, hindu puja items, krishna poshak, puja accessories');
  }

  set(title: string, description: string, keywords?: string, image?: string) {
    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    if (keywords) this.meta.updateTag({ name: 'keywords', content: keywords });

    // Open Graph
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:site_name', content: 'MadhavDevineCreation' });
    if (image) this.meta.updateTag({ property: 'og:image', content: image });

    // Twitter
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: title });
    this.meta.updateTag({ name: 'twitter:description', content: description });
  }

  setProduct(product: any) {
    this.set(
      product.metaTitle || `Buy ${product.name} | MadhavDevineCreation`,
      product.metaDescription || product.shortDescription || product.description.substring(0, 160),
      product.metaKeywords || product.tags?.join(', '),
      product.images?.[0]
    );
    this.addProductSchema(product);
  }

  addProductSchema(product: any) {
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      description: product.description,
      image: product.images,
      offers: {
        '@type': 'Offer',
        price: product.discountPrice || product.price,
        priceCurrency: 'INR',
        availability: product.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
        seller: { '@type': 'Organization', name: 'MadhavDevineCreation' }
      }
    };
    this.injectSchema(schema);
  }

  addOrganizationSchema() {
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'MadhavDevineCreation',
      description: 'Premium Pooja Items, LadduGopal Poshak & Hindu Accessories',
      url: 'https://madhavdevinecreation.com',
      sameAs: []
    };
    this.injectSchema(schema);
  }

  private injectSchema(schema: any) {
    const existing = document.getElementById('structured-data');
    if (existing) existing.remove();
    const script = document.createElement('script');
    script.id = 'structured-data';
    script.type = 'application/ld+json';
    script.text = JSON.stringify(schema);
    document.head.appendChild(script);
  }
}
