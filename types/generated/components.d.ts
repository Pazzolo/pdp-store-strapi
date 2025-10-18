import type { Schema, Struct } from '@strapi/strapi';

export interface ProductPrice extends Struct.ComponentSchema {
  collectionName: 'components_product_prices';
  info: {
    description: 'Pricing details for a product.';
    displayName: 'Price';
  };
  pluginOptions: {
    i18n: {
      localized: true;
    };
  };
  attributes: {
    currency: Schema.Attribute.String & Schema.Attribute.DefaultTo<'USD'>;
    current: Schema.Attribute.Decimal & Schema.Attribute.Required;
    discount_percentage: Schema.Attribute.Float;
    original: Schema.Attribute.Decimal;
  };
}

export interface ProductRating extends Struct.ComponentSchema {
  collectionName: 'components_product_ratings';
  info: {
    description: 'Aggregated rating information.';
    displayName: 'Rating';
  };
  pluginOptions: {
    i18n: {
      localized: true;
    };
  };
  attributes: {
    count: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
    value: Schema.Attribute.Float & Schema.Attribute.DefaultTo<0>;
  };
}

export interface ProductStockMatrix extends Struct.ComponentSchema {
  collectionName: 'components_product_stock_matrices';
  info: {
    description: 'Stock availability for a specific color and size combination.';
    displayName: 'Stock Matrix';
  };
  pluginOptions: {
    i18n: {
      localized: true;
    };
  };
  attributes: {
    color: Schema.Attribute.String & Schema.Attribute.Required;
    size: Schema.Attribute.String & Schema.Attribute.Required;
    stock: Schema.Attribute.Integer & Schema.Attribute.DefaultTo<0>;
  };
}

export interface ProductVariants extends Struct.ComponentSchema {
  collectionName: 'components_product_variants';
  info: {
    description: 'Variant options such as colors, sizes, and stock matrix.';
    displayName: 'Variants';
  };
  pluginOptions: {
    i18n: {
      localized: true;
    };
  };
  attributes: {
    color: Schema.Attribute.JSON;
    size: Schema.Attribute.JSON;
    stockMatrix: Schema.Attribute.Component<'product.stock-matrix', true>;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'product.price': ProductPrice;
      'product.rating': ProductRating;
      'product.stock-matrix': ProductStockMatrix;
      'product.variants': ProductVariants;
    }
  }
}
