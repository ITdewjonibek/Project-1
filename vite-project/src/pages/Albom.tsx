"use client";
import axios from "axios";
import { useEffect, useState } from "react";
import AttachFileIcon from "@mui/icons-material/AttachFile";
import Grid from "@mui/material/Grid";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";
import { Images } from "lucide-react";
import Select from "react-select";

interface Album {
  title: string;
  albumId: number;
  id: number;
  url: string;
}

export default function Album() {
  const [albums, setAlbums] = useState<Album[]>([]);
  const [filteredAlbums, setFilteredAlbums] = useState<Album[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [selectedOptions, setSelectedOptions] = useState<
    { value: string; label: string }[]
  >([]);

  const handlePageChange = (_: unknown, value: number) => {
    setCurrentPage(value);
  };

  const handleLimitChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setLimit(Number(event.target.value));
    setCurrentPage(1);
  };

  const handleFilterChange = (selected: any) => {
    setSelectedOptions(selected || []);
  };

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/photos").then((res) => {
      setAlbums(res.data);
      setFilteredAlbums(res.data);
    });
  }, []);

  useEffect(() => {
    const fetchFilteredAlbums = async () => {
      if (selectedOptions.length === 0) {
        setFilteredAlbums(albums);
        return;
      }

      const queryString = selectedOptions
        .map((opt) => `albumId=${opt.value}`)
        .join("&");

      try {
        const res = await axios.get(
          `https://jsonplaceholder.typicode.com/photos?_page=${queryString}&_limit=${limit}`
        );
        setFilteredAlbums(res.data);
        setCurrentPage(1);
      } catch (error) {
        console.error("Ma'lumot olishda xatolik:", error);
      }
    };

    fetchFilteredAlbums();
  }, [selectedOptions, albums]);

  const indexOfLastItem = currentPage * limit;
  const indexOfFirstItem = indexOfLastItem - limit;
  const currentItems = filteredAlbums.slice(indexOfFirstItem, indexOfLastItem);

  const uniqueOptions = Array.from(new Set(albums.map((a) => a.albumId)))
    .slice(0, 30)
    .map((id) => ({
      value: id.toString(),
      label: `Album ${id}`,
    }));

  return (
    <>
      <div className="flex items-center justify-between px-4 py-2">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <Images size={40} /> Albums
        </h2>
        <div className="flex items-center gap-2">
          <label htmlFor="limit" className="text-sm text-gray-600">
            Show:
          </label>
          <select
            id="limit"
            className="border rounded px-2 py-1 text-sm"
            value={limit}
            onChange={handleLimitChange}
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>
        </div>
      </div>

      <div className="px-4 mb-4">
        <Select
          options={uniqueOptions}
          isMulti
          value={selectedOptions}
          onChange={handleFilterChange}
          className="text-sm"
          placeholder="Filter by albumId..."
        />
      </div>

      <div className="cards grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
        {currentItems.map((album) => (
          <div className="card border p-4 rounded shadow-sm" key={album.id}>
            <h4 className="font-semibold mb-2">{album.title}</h4>
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRa2bAd_bj2BLO1iQAeYPOttgmcarORxmNAtA&s"
              alt={album.title}
              className="w-full h-40 object-cover rounded"
            />
            <Grid>
              <AttachFileIcon />
            </Grid>
          </div>
        ))}
      </div>

      <Stack spacing={2} className="flex justify-center my-6">
        <Pagination
          count={Math.ceil(filteredAlbums.length / limit)}
          page={currentPage}
          onChange={handlePageChange}
          shape="rounded"
          color="primary"
        />
      </Stack>
    </>
  );
}
