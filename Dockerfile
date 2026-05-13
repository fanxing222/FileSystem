# ---- Build Stage ----
FROM eclipse-temurin:17-jdk-jammy AS build
WORKDIR /app

# 复制 Maven wrapper 和 pom.xml（利用 Docker 缓存层）
COPY .mvn/ .mvn/
COPY mvnw pom.xml ./

# 给 mvnw 添加执行权限，下载依赖（缓存层）
RUN chmod +x mvnw && ./mvnw dependency:go-offline -B

# 复制源码并打包
COPY src/ src/
RUN ./mvnw clean package -DskipTests -B

# ---- Run Stage ----
FROM eclipse-temurin:17-jre-jammy
WORKDIR /app

# 从构建阶段复制 jar
COPY --from=build /app/target/*.jar app.jar

# Render 通过 PORT 环境变量指定端口
EXPOSE ${PORT:-8080}

ENTRYPOINT ["java", "-jar", "app.jar"]
