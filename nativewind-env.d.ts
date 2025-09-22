/// <reference types="nativewind/types" />
declare module "*.svg" {
  const Component: import("react").FC<import("react-native-svg").SvgProps>;
  export default Component;
}
