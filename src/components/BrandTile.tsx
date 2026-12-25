import asana from '../assets/brands/asana.svg'
import discord from '../assets/brands/discord.svg'
import github from '../assets/brands/github.svg'
import gmail from '../assets/brands/gmail.svg'
import linear from '../assets/brands/linear.svg'
import notion from '../assets/brands/notion.svg'
import pagerduty from '../assets/brands/pagerduty.svg'
import slack from '../assets/brands/slack.svg'
import teams from '../assets/brands/teams.svg'
import trello from '../assets/brands/trello.svg'
import './BrandTile.css'

const logos = { asana, discord, github, gmail, linear, notion, pagerduty, slack, teams, trello }

export type Brand = keyof typeof logos

export function BrandTile({ brand }: { brand: Brand }) {
  return (
    <span className="brand-tile">
      <img src={logos[brand]} alt="" />
    </span>
  )
}
