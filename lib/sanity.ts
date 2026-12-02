import {createClient} from '@sanity/client'
import {createImageUrlBuilder} from '@sanity/image-url'
import {SanityImageType} from "@/interfaces/SanityImageType";

export const client = createClient({
    apiVersion:'2025-02-06',
    dataset:'production',
    projectId:'422xv8fi',
    useCdn:false,
})

const builder = createImageUrlBuilder(client)

export function urlForImage(source: SanityImageType){
    return builder.image(source)
}