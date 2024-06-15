FROM node:20.11.1-alpine as builder
WORKDIR /bluequant-user-space

COPY package.json package-lock.json ./
RUN npm i
COPY . .
RUN npm run build

FROM node:20.11.1-alpine as runner
WORKDIR /bluequant-user-space
COPY --from=builder /bluequant-user-space/package.json .
COPY --from=builder /bluequant-user-space/node_modules ./node_modules
COPY --from=builder /bluequant-user-space/.next ./.next
COPY --from=builder /bluequant-user-space/messages ./messages
COPY --from=builder /bluequant-user-space/public ./public

EXPOSE 8080
CMD npm run start