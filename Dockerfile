FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json ./
RUN npm install

FROM node:22-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# NEXT_PUBLIC_* values are inlined into the client bundle at build time,
# so they must be provided as build args for the browser-side code to see them.
ARG NEXT_PUBLIC_SITE_URL
ARG NEXT_PUBLIC_CALCOM_EMBED_URL
ARG NEXT_PUBLIC_UPI_ID
ARG NEXT_PUBLIC_UPI_NAME
ARG NEXT_PUBLIC_UPI_QR_IMAGE_URL
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL
ENV NEXT_PUBLIC_CALCOM_EMBED_URL=$NEXT_PUBLIC_CALCOM_EMBED_URL
ENV NEXT_PUBLIC_UPI_ID=$NEXT_PUBLIC_UPI_ID
ENV NEXT_PUBLIC_UPI_NAME=$NEXT_PUBLIC_UPI_NAME
ENV NEXT_PUBLIC_UPI_QR_IMAGE_URL=$NEXT_PUBLIC_UPI_QR_IMAGE_URL

RUN npm run build

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
EXPOSE 3000
CMD ["node", "server.js"]
