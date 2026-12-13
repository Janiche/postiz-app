import { Injectable } from '@nestjs/common';

export abstract class ThirdPartyAbstract<T = any> {
  abstract checkConnection(
    apiKey: string
  ): Promise<false | { name: string; username: string; id: string }>;
  abstract sendData(apiKey: string, data: T): Promise<string>;
  [key: string]: ((apiKey: string, data?: any) => Promise<any>) | undefined;
}
export interface ThirdPartyParams {
  identifier: string;
  title: string;
  description: string;
  // where a connected integration shows up in the post editor
  position?: 'media' | 'media-library' | 'webhook';
  // what the service charges, shown on its card: 'limited' is free up to a limit
  plan?: 'free' | 'limited' | 'credits';
  planDetails?: string;
  // the page where the key is created
  guide?: string;
  // only one key per organization: adding it again replaces the old one
  singleKey?: boolean;
  // for a service that needs more than one value: the API key is then a JSON
  // with one value per field name
  fields: {
    name: string;
    description: string;
    type: string;
    placeholder: string;
    validation?: RegExp;
  }[];
  // An integration installed on the other platform instead of connected here
  // with an API key: the list opens this link. undefined hides it
  installUrl?: () => string | undefined;
}

// The values of a service with fields. Empty when it isn't a JSON, as the error
// of JSON.parse would carry part of the key
export const parseFields = (apiKey: string): Record<string, string> => {
  try {
    return JSON.parse(apiKey) || {};
  } catch (err) {
    return {};
  }
};

export function ThirdParty(params: ThirdPartyParams) {
  return function (target: any) {
    // Apply @Injectable decorator to the target class
    Injectable()(target);

    // Retrieve existing metadata or initialize an empty array
    const existingMetadata =
      Reflect.getMetadata('third:party', ThirdPartyAbstract) || [];

    // Add the metadata information for this method
    existingMetadata.push({ target, ...params });

    // Define metadata on the class prototype (so it can be retrieved from the class)
    Reflect.defineMetadata('third:party', existingMetadata, ThirdPartyAbstract);
  };
}
