import type { Schema, Struct } from '@strapi/strapi';

export interface CollectionSchemaCollectionOem extends Struct.ComponentSchema {
  collectionName: 'components_collection_schema_collection_oems';
  info: {
    displayName: 'Collection-oem';
  };
  attributes: {
    button: Schema.Attribute.String;
    button_link: Schema.Attribute.String;
    description: Schema.Attribute.Blocks;
    sutitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface CollectionSchemaCollectionProduct
  extends Struct.ComponentSchema {
  collectionName: 'components_collection_schema_collection_products';
  info: {
    displayName: 'Collection-product';
  };
  attributes: {
    button: Schema.Attribute.String;
    button_link: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    product_category: Schema.Attribute.Relation<
      'oneToOne',
      'api::product-category.product-category'
    >;
    title: Schema.Attribute.String;
  };
}

export interface GlobalSchemaButton extends Struct.ComponentSchema {
  collectionName: 'components_global_schema_buttons';
  info: {
    displayName: 'Button';
  };
  attributes: {
    button: Schema.Attribute.String;
    button_link: Schema.Attribute.String;
  };
}

export interface GlobalSchemaMenuItem extends Struct.ComponentSchema {
  collectionName: 'components_global_schema_menu_items';
  info: {
    displayName: 'Primary-menu';
  };
  attributes: {
    custom_subitems: Schema.Attribute.Component<
      'global-schema.menu-sub-items',
      true
    >;
    label: Schema.Attribute.String;
    link: Schema.Attribute.String;
  };
}

export interface GlobalSchemaMenuSubItems extends Struct.ComponentSchema {
  collectionName: 'components_global_schema_menu_sub_items';
  info: {
    displayName: 'Secondary-menu';
  };
  attributes: {
    label: Schema.Attribute.String;
    link: Schema.Attribute.String;
  };
}

export interface GlobalSchemaPictureSet extends Struct.ComponentSchema {
  collectionName: 'components_global_schema_picture_sets';
  info: {
    displayName: 'Picture-set';
  };
  attributes: {
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    title: Schema.Attribute.String;
  };
}

export interface GlobalSchemaSeo extends Struct.ComponentSchema {
  collectionName: 'components_global_schema_seos';
  info: {
    displayName: 'Seo';
  };
  attributes: {
    canonical_url: Schema.Attribute.String;
    meta_description: Schema.Attribute.String;
    meta_title: Schema.Attribute.String;
    og_image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
  };
}

export interface GlobalSchemaTechInsights extends Struct.ComponentSchema {
  collectionName: 'components_global_schema_tech_insights';
  info: {
    displayName: 'TechInsights';
  };
  attributes: {
    action_grid: Schema.Attribute.Component<
      'home-schema.home-action-grid',
      true
    >;
    title: Schema.Attribute.String;
  };
}

export interface GlobalSchemaThreelevelMenu extends Struct.ComponentSchema {
  collectionName: 'components_global_schema_threelevel_menus';
  info: {
    displayName: 'Threelevel-menu';
  };
  attributes: {
    label: Schema.Attribute.String;
  };
}

export interface GlobalSchemaTitle extends Struct.ComponentSchema {
  collectionName: 'components_global_schema_titles';
  info: {
    displayName: 'Title';
  };
  attributes: {
    advantages_section: Schema.Attribute.Component<
      'home-schema.home-advantage-card',
      true
    >;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface HomeSchemaHomeActionGrid extends Struct.ComponentSchema {
  collectionName: 'components_home_schema_home_action_grids';
  info: {
    displayName: 'Home-action-grid';
  };
  attributes: {
    description: Schema.Attribute.Blocks;
    icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    link: Schema.Attribute.String;
    metatitle: Schema.Attribute.String;
  };
}

export interface HomeSchemaHomeAdvantageCard extends Struct.ComponentSchema {
  collectionName: 'components_home_schema_home_advantage_cards';
  info: {
    displayName: 'Home-advantage-card';
  };
  attributes: {
    features: Schema.Attribute.Blocks;
    icon_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    metatitle: Schema.Attribute.String;
  };
}

export interface HomeSchemaHomeBannerSlide extends Struct.ComponentSchema {
  collectionName: 'components_home_schema_home_banner_slides';
  info: {
    displayName: 'Home-banner-slide';
  };
  attributes: {
    bg_image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    button_link: Schema.Attribute.String;
    button_text: Schema.Attribute.String;
    description: Schema.Attribute.Blocks;
    title: Schema.Attribute.String;
  };
}

export interface HomeSchemaHomeCompanyHighlight extends Struct.ComponentSchema {
  collectionName: 'components_home_schema_home_company_highlights';
  info: {
    displayName: 'Home-company-highlight';
  };
  attributes: {
    button: Schema.Attribute.Component<'global-schema.button', true>;
    description: Schema.Attribute.Blocks;
    description_card: Schema.Attribute.Component<
      'home-schema.home-description-card',
      true
    >;
    video_url: Schema.Attribute.String;
  };
}

export interface HomeSchemaHomeComponent extends Struct.ComponentSchema {
  collectionName: 'components_home_schema_home_components';
  info: {
    displayName: 'Home-component';
  };
  attributes: {
    label: Schema.Attribute.String;
  };
}

export interface HomeSchemaHomeDescriptionCard extends Struct.ComponentSchema {
  collectionName: 'components_home_schema_home_description_cards';
  info: {
    displayName: 'Home-description-card';
  };
  attributes: {
    icon: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    metatitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface HomeSchemaHomeDict extends Struct.ComponentSchema {
  collectionName: 'components_home_schema_home_dicts';
  info: {
    displayName: 'Home-dict';
  };
  attributes: {
    description: Schema.Attribute.Blocks;
    gallery: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    title: Schema.Attribute.String;
  };
}

export interface HomeSchemaHomeOemOrmInfoCard extends Struct.ComponentSchema {
  collectionName: 'components_home_schema_home_oem_orm_info_cards';
  info: {
    displayName: 'Home-OemOrmInfoCard';
  };
  attributes: {
    picture_set: Schema.Attribute.Component<'global-schema.picture-set', true>;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface HomeSchemaHomeProduct extends Struct.ComponentSchema {
  collectionName: 'components_home_schema_home_products';
  info: {
    displayName: 'Home-product';
  };
  attributes: {
    bg_image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    button_link: Schema.Attribute.String;
    button_text: Schema.Attribute.String;
    product_series: Schema.Attribute.Relation<
      'oneToOne',
      'api::product-category.product-category'
    >;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface HomeSchemaHomeProductLine extends Struct.ComponentSchema {
  collectionName: 'components_home_schema_home_product_lines';
  info: {
    displayName: 'Home-product-line';
  };
  attributes: {
    description: Schema.Attribute.Blocks;
    product: Schema.Attribute.Component<'home-schema.home-product', true>;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface HomeSchemaHomeSolution extends Struct.ComponentSchema {
  collectionName: 'components_home_schema_home_solutions';
  info: {
    displayName: 'Home-solution';
  };
  attributes: {
    bg_image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    link: Schema.Attribute.String;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface HomeSchemaHomeSolutionBlock extends Struct.ComponentSchema {
  collectionName: 'components_home_schema_home_solution_blocks';
  info: {
    displayName: 'Home-solution-block';
  };
  attributes: {
    description: Schema.Attribute.Blocks;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    link_text: Schema.Attribute.String;
    link_url: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface HomeSchemaHomeSolutionCard extends Struct.ComponentSchema {
  collectionName: 'components_home_schema_home_solution_cards';
  info: {
    displayName: 'Home-solution-card';
  };
  attributes: {
    icon_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    link: Schema.Attribute.String;
    solution_category: Schema.Attribute.Relation<
      'oneToOne',
      'api::product-category.product-category'
    >;
    title: Schema.Attribute.String;
  };
}

export interface HomeSchemaHomeStatItem extends Struct.ComponentSchema {
  collectionName: 'components_home_schema_home_stat_items';
  info: {
    displayName: 'Home-stat-item';
  };
  attributes: {
    label: Schema.Attribute.String;
    number: Schema.Attribute.String;
  };
}

export interface HomeSchemaSolutionLine extends Struct.ComponentSchema {
  collectionName: 'components_home_schema_solution_lines';
  info: {
    displayName: 'Home-solution-line';
  };
  attributes: {
    button_link: Schema.Attribute.String;
    button_text: Schema.Attribute.String;
    solution: Schema.Attribute.Component<'home-schema.home-solution', true>;
    solution_card: Schema.Attribute.Component<
      'home-schema.home-solution-card',
      true
    >;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface MenuSchemaMenu extends Struct.ComponentSchema {
  collectionName: 'components_menu_schema_menus';
  info: {
    displayName: 'Menu';
  };
  attributes: {
    label: Schema.Attribute.String;
    link: Schema.Attribute.String;
    sub_menu: Schema.Attribute.Component<'menu-schema.sub-menu', true>;
  };
}

export interface MenuSchemaSubMenu extends Struct.ComponentSchema {
  collectionName: 'components_menu_schema_sub_menus';
  info: {
    displayName: 'Sub-menu';
  };
  attributes: {
    label: Schema.Attribute.String;
    link: Schema.Attribute.String;
    sub_submenu: Schema.Attribute.Component<'menu-schema.sub-submenu', true>;
  };
}

export interface MenuSchemaSubSubmenu extends Struct.ComponentSchema {
  collectionName: 'components_menu_schema_sub_submenus';
  info: {
    displayName: 'Sub-submenu';
  };
  attributes: {
    icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    label: Schema.Attribute.String;
    link: Schema.Attribute.String;
    product: Schema.Attribute.Relation<'oneToOne', 'api::product.product'>;
  };
}

export interface ProductSectionSchemaProductSectionDescription
  extends Struct.ComponentSchema {
  collectionName: 'components_product_section_schema_product_section_descriptions';
  info: {
    displayName: 'ProductSection-description';
  };
  attributes: {
    content: Schema.Attribute.Blocks;
    main_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    section_title: Schema.Attribute.String;
  };
}

export interface ProductSectionSchemaProductSectionDocuments
  extends Struct.ComponentSchema {
  collectionName: 'components_product_section_schema_product_section_documents';
  info: {
    displayName: 'ProductSection-documents';
  };
  attributes: {
    documents: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    section_title: Schema.Attribute.String;
  };
}

export interface ProductSectionSchemaProductSectionFeatures
  extends Struct.ComponentSchema {
  collectionName: 'components_product_section_schema_product_section_features';
  info: {
    displayName: 'ProductSection-features';
  };
  attributes: {
    features: Schema.Attribute.Component<
      'product-section-schema.product-section-peculiarity',
      true
    >;
    section_title: Schema.Attribute.String;
  };
}

export interface ProductSectionSchemaProductSectionGallery
  extends Struct.ComponentSchema {
  collectionName: 'components_product_section_schema_product_section_galleries';
  info: {
    displayName: 'ProductSection-gallery';
  };
  attributes: {
    images: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    section_title: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface ProductSectionSchemaProductSectionGplot
  extends Struct.ComponentSchema {
  collectionName: 'components_product_section_schema_product_section_gplots';
  info: {
    displayName: 'ProductSection-gplot';
  };
  attributes: {
    gplot: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    section_title: Schema.Attribute.String;
  };
}

export interface ProductSectionSchemaProductSectionHero
  extends Struct.ComponentSchema {
  collectionName: 'components_product_section_schema_product_section_heroes';
  info: {
    displayName: 'ProductSection-hero';
  };
  attributes: {
    backgroundImage: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    buttonLink: Schema.Attribute.String;
    buttonText: Schema.Attribute.String;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface ProductSectionSchemaProductSectionPeculiarity
  extends Struct.ComponentSchema {
  collectionName: 'components_product_section_schema_product_section_peculiarities';
  info: {
    displayName: 'ProductSection-peculiarity';
  };
  attributes: {
    icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    text: Schema.Attribute.String;
  };
}

export interface ProductSectionSchemaProductSectionPlan
  extends Struct.ComponentSchema {
  collectionName: 'components_product_section_schema_product_section_plans';
  info: {
    displayName: 'ProductSection-plan';
  };
  attributes: {
    plan_products: Schema.Attribute.Relation<
      'oneToMany',
      'api::product.product'
    >;
    title: Schema.Attribute.String;
  };
}

export interface ProductSectionSchemaProductSectionRelated
  extends Struct.ComponentSchema {
  collectionName: 'components_product_section_schema_product_section_relateds';
  info: {
    displayName: 'ProductSection-related';
  };
  attributes: {
    products: Schema.Attribute.Relation<'oneToMany', 'api::product.product'>;
    section_title: Schema.Attribute.String;
  };
}

export interface ProductSectionSchemaProductSectionSize
  extends Struct.ComponentSchema {
  collectionName: 'components_product_section_schema_product_section_sizes';
  info: {
    displayName: 'ProductSection-size';
  };
  attributes: {
    dimension_figure: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    section_title: Schema.Attribute.String;
  };
}

export interface ProductSectionSchemaProductSectionSpecs
  extends Struct.ComponentSchema {
  collectionName: 'components_product_section_schema_product_section_specs';
  info: {
    displayName: 'ProductSection-specs';
  };
  attributes: {
    section_title: Schema.Attribute.String;
    specs_html: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
  };
}

export interface ProductSectionSchemaProductSectionStructure
  extends Struct.ComponentSchema {
  collectionName: 'components_product_section_schema_product_section_structures';
  info: {
    displayName: 'ProductSection-structure';
  };
  attributes: {
    section_title: Schema.Attribute.String;
    structure_chart: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
  };
}

export interface ProductSectionSchemaProductSectionVideo
  extends Struct.ComponentSchema {
  collectionName: 'components_product_section_schema_product_section_videos';
  info: {
    displayName: 'ProductSection-video';
  };
  attributes: {};
}

export interface SharedMedia extends Struct.ComponentSchema {
  collectionName: 'components_shared_media';
  info: {
    displayName: 'Media';
    icon: 'file-video';
  };
  attributes: {
    file: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
  };
}

export interface SharedQuote extends Struct.ComponentSchema {
  collectionName: 'components_shared_quotes';
  info: {
    displayName: 'Quote';
    icon: 'indent';
  };
  attributes: {
    body: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SharedRichText extends Struct.ComponentSchema {
  collectionName: 'components_shared_rich_texts';
  info: {
    description: '';
    displayName: 'Rich text';
    icon: 'align-justify';
  };
  attributes: {
    body: Schema.Attribute.RichText;
  };
}

export interface SharedSlider extends Struct.ComponentSchema {
  collectionName: 'components_shared_sliders';
  info: {
    description: '';
    displayName: 'Slider';
    icon: 'address-book';
  };
  attributes: {
    files: Schema.Attribute.Media<'images', true>;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'collection-schema.collection-oem': CollectionSchemaCollectionOem;
      'collection-schema.collection-product': CollectionSchemaCollectionProduct;
      'global-schema.button': GlobalSchemaButton;
      'global-schema.menu-item': GlobalSchemaMenuItem;
      'global-schema.menu-sub-items': GlobalSchemaMenuSubItems;
      'global-schema.picture-set': GlobalSchemaPictureSet;
      'global-schema.seo': GlobalSchemaSeo;
      'global-schema.tech-insights': GlobalSchemaTechInsights;
      'global-schema.threelevel-menu': GlobalSchemaThreelevelMenu;
      'global-schema.title': GlobalSchemaTitle;
      'home-schema.home-action-grid': HomeSchemaHomeActionGrid;
      'home-schema.home-advantage-card': HomeSchemaHomeAdvantageCard;
      'home-schema.home-banner-slide': HomeSchemaHomeBannerSlide;
      'home-schema.home-company-highlight': HomeSchemaHomeCompanyHighlight;
      'home-schema.home-component': HomeSchemaHomeComponent;
      'home-schema.home-description-card': HomeSchemaHomeDescriptionCard;
      'home-schema.home-dict': HomeSchemaHomeDict;
      'home-schema.home-oem-orm-info-card': HomeSchemaHomeOemOrmInfoCard;
      'home-schema.home-product': HomeSchemaHomeProduct;
      'home-schema.home-product-line': HomeSchemaHomeProductLine;
      'home-schema.home-solution': HomeSchemaHomeSolution;
      'home-schema.home-solution-block': HomeSchemaHomeSolutionBlock;
      'home-schema.home-solution-card': HomeSchemaHomeSolutionCard;
      'home-schema.home-stat-item': HomeSchemaHomeStatItem;
      'home-schema.solution-line': HomeSchemaSolutionLine;
      'menu-schema.menu': MenuSchemaMenu;
      'menu-schema.sub-menu': MenuSchemaSubMenu;
      'menu-schema.sub-submenu': MenuSchemaSubSubmenu;
      'product-section-schema.product-section-description': ProductSectionSchemaProductSectionDescription;
      'product-section-schema.product-section-documents': ProductSectionSchemaProductSectionDocuments;
      'product-section-schema.product-section-features': ProductSectionSchemaProductSectionFeatures;
      'product-section-schema.product-section-gallery': ProductSectionSchemaProductSectionGallery;
      'product-section-schema.product-section-gplot': ProductSectionSchemaProductSectionGplot;
      'product-section-schema.product-section-hero': ProductSectionSchemaProductSectionHero;
      'product-section-schema.product-section-peculiarity': ProductSectionSchemaProductSectionPeculiarity;
      'product-section-schema.product-section-plan': ProductSectionSchemaProductSectionPlan;
      'product-section-schema.product-section-related': ProductSectionSchemaProductSectionRelated;
      'product-section-schema.product-section-size': ProductSectionSchemaProductSectionSize;
      'product-section-schema.product-section-specs': ProductSectionSchemaProductSectionSpecs;
      'product-section-schema.product-section-structure': ProductSectionSchemaProductSectionStructure;
      'product-section-schema.product-section-video': ProductSectionSchemaProductSectionVideo;
      'shared.media': SharedMedia;
      'shared.quote': SharedQuote;
      'shared.rich-text': SharedRichText;
      'shared.slider': SharedSlider;
    }
  }
}
