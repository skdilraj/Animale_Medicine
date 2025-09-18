import React from "react";
export default function Blog() {
    return (
        <article class="overflow-hidden rounded-lg shadow-sm transition hover:shadow-lg w-sm m-4">
            <img
                alt=""
                src="https://www.msd-animal-health.ie/wp-content/uploads/sites/12/2020/06/Kennedy-19.jpg"
                class="h-56 w-full object-cover"
            />

            <div class="bg-white p-4 sm:p-6">
                <time datetime="2022-10-10" class="block text-xs text-gray-500"> 10th Oct 2022 </time>

                <a href="#">
                    <h3 class="mt-0.5 text-lg text-gray-900">Ring Worm</h3>
                </a>

                <p class="mt-2 line-clamp-3 text-sm/relaxed text-gray-500">
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Recusandae dolores, possimus
                    pariatur animi temporibus nesciunt praesentium dolore sed nulla ipsum eveniet corporis quidem,
                    mollitia itaque minus soluta, voluptates neque explicabo tempora nisi culpa eius atque
                    dignissimos. Molestias explicabo corporis voluptatem?
                </p>
            </div>
        </article>
    )
}
