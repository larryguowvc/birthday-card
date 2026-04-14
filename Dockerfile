# 基础镜像
FROM nginx:alpine

# 拷贝打包好的 React 静态文件到 Nginx
COPY build/ /usr/share/nginx/html/

# 暴露端口
EXPOSE 80

# 启动 Nginx
CMD ["nginx", "-g", "daemon off;"]
