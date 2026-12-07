export interface RegistryItemFile {
  path: string;
  type: string;
  target?: string;
  content?: string;
}

export interface RegistryItem {
  name: string;
  type: string;
  description?: string;
  dependencies?: string[];
  devDependencies?: string[];
  registryDependencies?: string[];
  files?: RegistryItemFile[];
  meta?: {
    keywords?: string[];
    demoProps?: Record<string, unknown>;
  };
}

export interface RegistryJson {
  $schema: string;
  name: string;
  homepage: string;
  items: RegistryItem[];
}
