# A glass logo that holds still on mobile

The emerald F on our homepage has two versions. One responds to a pointer. The other is a still rendered from the same scene.

## Start with the silhouette

Two pieces form the letter. We leave a gap under the top bar so the shape stays recognizable when it shrinks to the size of the navigation mark. A narrow bevel along each edge catches the brightest highlights.

## Keep the still in view

The page draws the still first. On wider screens with motion enabled, the browser loads Three.js and renders a frame before hiding the image. The two versions share a square container, so the headline stays where it is during the switch.

## Give motion an off switch

When the mark leaves the viewport, we pause rendering. On narrow screens or with reduced motion enabled, the still remains in place. The same image takes over if the browser loses its WebGL context.

Try the [interactive mark](/playground) to explore how a change in color affects the edges.
