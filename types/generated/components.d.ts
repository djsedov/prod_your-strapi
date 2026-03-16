import type { Schema, Struct } from '@strapi/strapi';

export interface ContentContent extends Struct.ComponentSchema {
  collectionName: 'components_content_contents';
  info: {
    displayName: 'content';
    icon: 'briefcase';
  };
  attributes: {
    content_rich: Schema.Attribute.Blocks;
  };
}

export interface MessagesMessages extends Struct.ComponentSchema {
  collectionName: 'components_messages_messages';
  info: {
    description: '';
    displayName: 'messages';
  };
  attributes: {
    message: Schema.Attribute.RichText;
    sender: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'content.content': ContentContent;
      'messages.messages': MessagesMessages;
    }
  }
}
