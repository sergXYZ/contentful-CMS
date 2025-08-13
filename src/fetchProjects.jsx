import React, { useEffect, useState } from 'react'
import { createClient } from 'contentful'
import axios from 'axios'
const client = createClient({
  space: 'nhu1v1fvmusf',
  environment: 'master', // defaults to 'master' if not set
  accessToken: import.meta.env.VITE_API_KEY,
})

// client
//   .getEntries({ content_type: 'project' })
//   .then((response) => console.log(response))
//   .catch(console.error)

export const useFetchProject = () => {
  const [isLoading, setIsLoading] = useState(true)
  const [projects, setProjects] = useState([])
  const getData = async () => {
    try {
      const response = await client.getEntries({ content_type: 'project' })
      const project = response.items.map((item) => {
        const { image, title, url } = item.fields
        const { id } = item.sys
        const img = image?.fields?.file?.url
        return { id, img, title, url }
      })
      setIsLoading(false)
      setProjects(project)
    } catch (error) {
      console.error(error)
      setIsLoading(false)
    }
  }
  useEffect(() => {
    getData()
  }, [])
  return { isLoading, projects }
}
