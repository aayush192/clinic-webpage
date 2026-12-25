import type { Service } from '../types/api'
import { PhotoTile } from './PhotoTile'
import { TileGrid } from './TileGrid'

interface ServiceTilesProps {
  services: Service[]
  category?: string
}

/** Numbers stay the same when the list is filtered. */
export function ServiceTiles({ services, category }: ServiceTilesProps) {
  return (
    <TileGrid>
      {services.map((service, index) =>
        category && service.category !== category ? null : (
          <PhotoTile
            key={service.slug}
            to={`/services/${service.slug}`}
            photo={service.slug}
            number={index + 1}
            title={service.name}
            text={service.description}
            note={service.visits}
          />
        ),
      )}
    </TileGrid>
  )
}
