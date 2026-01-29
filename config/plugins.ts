// export default () => ({});


// ./config/plugins.ts
export default () => ({
  upload: {
    config: {
      // 核心：设置最大文件大小（单位：字节）
      sizeLimit: 500 * 1024 * 1024,  // 500MB，你可以改成 1024 * 1024 * 1024 = 1GB
      // 可选：禁用图像断点生成（PDF 不需要，但有时能避免 sharp 处理错误）
      breakpoints: {},
      // 如果你用了第三方 provider（如 Cloudinary），在这里加 provider 配置
      // provider: 'cloudinary',
      // providerOptions: { ... },
    },
  },
});