import type { TurboModule } from 'react-native';
import { TurboModuleRegistry } from 'react-native';

export interface Spec extends TurboModule {
  getApiKey(): string;
}

export default TurboModuleRegistry.getEnforcing<Spec>('NativeApiKey');
